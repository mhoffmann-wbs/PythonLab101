/// <reference lib="webworker" />
// Runs Python snippets with Pyodide in a Web Worker, so the page stays responsive.
// Pyodide (~10 MB) is fetched from the CDN on the first run only; packages (numpy, pandas,
// matplotlib, …) load on demand when the code imports them.
// Phase 1 (PLAN.md) replaces this worker with the runtime ported from PCAP_prep (trace, input(),
// timeout).

import { LAB_PY, type CellResult, type CellRun } from './capture.ts';

const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v314.0.7/full/';
/** The working directory; emptied and seeded with the panel's files before every run. */
const WORK_DIR = '/home/pyodide/lab';

export interface RunRequest {
	id: number;
	code: string;
	/**
	 * Run as a cell in this namespace (capture.ts): the result then carries the last expression's
	 * value and the assigned variables. Without a scope the code runs in Pyodide's globals.
	 */
	scope?: string;
	/** Empty the scope first. */
	fresh?: boolean;
	/** Print the last expression's repr, as a notebook does. */
	display?: boolean;
	/** Files to put in the working directory before the run (name → text). */
	files?: Record<string, string>;
}

export type WorkerMessage =
	| { id: number; type: 'status'; status: 'loading' | 'packages' | 'running' }
	| { id: number; type: 'result'; stdout: string; images: string[]; cell?: CellRun }
	| { id: number; type: 'error'; message: string; stdout: string };

interface Pyodide {
	runPythonAsync(code: string): Promise<unknown>;
	loadPackagesFromImports(code: string): Promise<void>;
	globals: { set(name: string, value: unknown): void };
	setStdout(options: { batched: (text: string) => void }): void;
	setStderr(options: { batched: (text: string) => void }): void;
	FS: {
		mkdirTree(path: string): void;
		writeFile(path: string, data: string | Uint8Array): void;
		chdir(path: string): void;
		readdir(path: string): string[];
		stat(path: string): { mode: number };
		isDir(mode: number): boolean;
		unlink(path: string): void;
	};
}

let pyodide: Promise<Pyodide> | null = null;

// Make matplotlib (once the code imports it) render off-screen and hand back every open figure as a PNG.
const SETUP = `
def _lab_figures():
    import sys
    if "matplotlib.pyplot" not in sys.modules:
        return []
    import base64, io, warnings
    plt = sys.modules["matplotlib.pyplot"]
    images = []
    for num in plt.get_fignums():
        buffer = io.BytesIO()
        # Agg in Pyodide emits deprecation warnings for fractional sizes – not the reader's problem.
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            plt.figure(num).savefig(buffer, format="png", dpi=110, bbox_inches="tight")
        images.append(base64.b64encode(buffer.getvalue()).decode())
    plt.close("all")
    return images
`;

/** Before matplotlib is imported: draw off-screen, and plt.show() draws nothing (figures come back). */
const MPL_SETUP = `
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as _plt
_plt.show = lambda *args, **kwargs: None
`;

/** Empties the working directory and writes the run's files, so every run starts fresh. */
function seedFiles(py: Pyodide, files: Record<string, string>) {
	for (const name of py.FS.readdir(WORK_DIR)) {
		if (name === '.' || name === '..') continue;
		const path = `${WORK_DIR}/${name}`;
		if (!py.FS.isDir(py.FS.stat(path).mode)) py.FS.unlink(path);
	}
	for (const [name, data] of Object.entries(files)) py.FS.writeFile(`${WORK_DIR}/${name}`, data);
}

async function load(): Promise<Pyodide> {
	const { loadPyodide } = await import(/* @vite-ignore */ `${PYODIDE_URL}pyodide.mjs`);
	const py: Pyodide = await loadPyodide({ indexURL: PYODIDE_URL });
	await py.runPythonAsync(SETUP);
	await py.runPythonAsync(LAB_PY);
	py.FS.mkdirTree(WORK_DIR);
	py.FS.chdir(WORK_DIR);
	return py;
}

const post = (message: WorkerMessage) => self.postMessage(message);

self.onmessage = async (event: MessageEvent<RunRequest>) => {
	const { id, code, scope, fresh = false, display = false, files = {} } = event.data;
	let stdout = '';
	try {
		if (!pyodide) {
			post({ id, type: 'status', status: 'loading' });
			pyodide = load();
		}
		const py = await pyodide.catch((error) => {
			pyodide = null; // allow a retry after a network failure
			throw error;
		});
		post({ id, type: 'status', status: 'packages' });
		await py.loadPackagesFromImports(code);
		if (/\bmatplotlib\b/.test(code)) await py.runPythonAsync(MPL_SETUP);
		seedFiles(py, files);
		py.setStdout({ batched: (text) => (stdout += text + '\n') });
		py.setStderr({ batched: (text) => (stdout += text + '\n') });
		post({ id, type: 'status', status: 'running' });
		let cell: CellRun | undefined;
		if (scope === undefined) await py.runPythonAsync(code);
		else {
			py.globals.set('_lab_code', code);
			py.globals.set('_lab_scope', scope);
			const json = await py.runPythonAsync(
				`_lab_run(_lab_code, _lab_namespace(_lab_scope, ${fresh ? 'True' : 'False'}), ${display ? 'True' : 'False'})`
			);
			const parsed: CellResult = JSON.parse(json as string);
			if ('error' in parsed) {
				post({ id, type: 'error', message: parsed.error, stdout });
				return;
			}
			cell = parsed;
		}
		const images = (await py.runPythonAsync('_lab_figures()')) as { toJs(): string[] };
		post({ id, type: 'result', stdout, images: images.toJs(), cell });
	} catch (error) {
		post({
			id,
			type: 'error',
			message: error instanceof Error ? error.message : String(error),
			stdout
		});
	}
};
