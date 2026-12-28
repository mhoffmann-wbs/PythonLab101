/// <reference lib="webworker" />
// The Web Worker that owns the Pyodide instance, so the page stays responsive. Pyodide (~10 MB)
// comes from the jsDelivr CDN, which sends CORS and `Cross-Origin-Resource-Policy: cross-origin`,
// so it loads on the cross-origin isolated page too. Packages (numpy, pandas, matplotlib, …) load
// when the code imports them. client.ts terminates the worker when a run takes too long.
import { waitForLine } from './inputChannel.ts';
import type { FromWorker, ToWorker } from './protocol.ts';
import { mayNeedPackages, prepare, runPython, type Pyodide } from './runtime.ts';

const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v314.0.7/full/';

const post = (message: FromWorker) => self.postMessage(message);

const ready: Promise<Pyodide> = import(/* @vite-ignore */ `${PYODIDE_URL}pyodide.mjs`)
	.then(({ loadPyodide }) => loadPyodide({ indexURL: PYODIDE_URL }) as Promise<Pyodide>)
	.then(
		(py) => {
			post({ type: 'ready' });
			return py;
		},
		(error: unknown) => {
			post({ type: 'failed', message: String(error) });
			throw error;
		}
	);

let inputBuffer: SharedArrayBuffer | null = null;

self.onmessage = async ({ data }: MessageEvent<ToWorker>) => {
	if (data.type === 'init') {
		inputBuffer = data.inputBuffer;
		return;
	}
	const py = await ready;
	const { id, req } = data;
	if (mayNeedPackages(req.code)) {
		post({ type: 'packages', id });
		try {
			await prepare(py, req.code);
		} catch {
			// A package that fails to download shows up as an ImportError when the code runs.
		}
	}
	const buffer = req.interactive ? inputBuffer : null;
	post({ type: 'start', id });
	const result = runPython(py, req, {
		onStdout: (text) => post({ type: 'stdout', id, text }),
		onStderr: (text) => post({ type: 'stderr', id, text }),
		onInput: buffer ? () => waitForLine(buffer, () => post({ type: 'input', id })) : undefined
	});
	post({ type: 'done', id, result });
};
