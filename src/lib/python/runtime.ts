// Runs the reader's code in a Pyodide instance with harness.py (ported from PCAP_prep's
// runtime.ts). Synchronous once the packages are loaded, so input() can block on shared memory.
import harness from './harness.py?raw';
import tracer from './trace.py?raw';
import { MAX_TRACE_STEPS, type Trace } from './traceTypes.ts';
import type { RunRequest, RunResult } from './protocol.ts';

/** The working directory; emptied and seeded with the run's files before every run. */
export const WORK_DIR = '/home/pyodide/lab';

/** The parts of Pyodide's API the runtime uses. */
export interface Pyodide {
	runPython(code: string, options?: { globals?: PyProxy }): unknown;
	loadPackagesFromImports(code: string): Promise<unknown>;
	globals: PyProxy;
	setStdout(options: { write: (buffer: Uint8Array) => number }): void;
	setStderr(options: { write: (buffer: Uint8Array) => number }): void;
	setStdin(options: { stdin: () => string | null | undefined }): void;
}

interface PyProxy {
	get(name: string): (...args: unknown[]) => unknown;
}

type Harness = {
	reset: (files: string) => void;
	prepare: (src: string) => void;
	run: (
		src: string,
		scope: string | undefined,
		fresh: boolean,
		display: boolean,
		checks: string,
		quietInput: boolean
	) => string;
	files: () => string;
	figures: () => string;
	trace: (src: string, heapAll: boolean, maxSteps: number) => string;
};

const harnesses = new WeakMap<Pyodide, Harness>();

function harnessFor(py: Pyodide): Harness {
	let h = harnesses.get(py);
	if (!h) {
		const ns = py.globals.get('dict')() as PyProxy;
		py.runPython(harness, { globals: ns });
		py.runPython(tracer, { globals: ns });
		ns.get('lab_init')(WORK_DIR);
		h = {
			reset: ns.get('lab_reset'),
			prepare: ns.get('lab_prepare'),
			run: ns.get('lab_run') as Harness['run'],
			files: ns.get('lab_files') as Harness['files'],
			figures: ns.get('lab_figures') as Harness['figures'],
			trace: ns.get('lab_trace') as Harness['trace']
		};
		harnesses.set(py, h);
	}
	return h;
}

/** Whether the code imports a package Pyodide must download first (a cheap pre-check). */
export const mayNeedPackages = (code: string) => /^\s*(import|from)\s/m.test(code);

/** Downloads the packages the code imports and imports the heavy ones, before the clock starts. */
export async function prepare(py: Pyodide, code: string): Promise<void> {
	await py.loadPackagesFromImports(code);
	harnessFor(py).prepare(code);
}

export interface RunHooks {
	onStdout?: (text: string) => void;
	onStderr?: (text: string) => void;
	/**
	 * Called (and may block) when input() has no stdin lines left: a line, or null to end the input.
	 * harness.py echoes every line read into stdout.
	 */
	onInput?: () => string | null;
}

/**
 * Characters of output kept per stream. An endless loop that prints would otherwise flood the page
 * with messages until it freezes before the time limit can stop the program.
 */
export const MAX_OUTPUT = 100_000;
export const OUTPUT_CUT = '\n… (output cut: too long)\n';

export const capture = (onText?: (text: string) => void) => {
	const decoder = new TextDecoder();
	const chunks: string[] = [];
	let length = 0;
	return {
		write: (buffer: Uint8Array) => {
			if (length >= MAX_OUTPUT) return buffer.length;
			let text = decoder.decode(buffer, { stream: true });
			if (length + text.length >= MAX_OUTPUT)
				text = text.slice(0, MAX_OUTPUT - length) + OUTPUT_CUT;
			length += text.length;
			chunks.push(text);
			onText?.(text);
			return buffer.length;
		},
		text: () => chunks.join('')
	};
};

/** Runs one program in a fresh working directory (call `prepare` first). */
export function runPython(py: Pyodide, req: RunRequest, hooks: RunHooks = {}): RunResult {
	const h = harnessFor(py);
	const out = capture(hooks.onStdout);
	const err = capture(hooks.onStderr);
	const lines = req.stdin ? req.stdin.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n') : [];
	py.setStdout({ write: out.write });
	py.setStderr({ write: err.write });
	py.setStdin({
		stdin: () => (lines.length ? lines.shift() : (hooks.onInput?.() ?? undefined))
	});
	h.reset(JSON.stringify(req.files ?? {}));
	const files = () => JSON.parse(h.files()) as RunResult['files'];
	if (req.trace) {
		const trace = JSON.parse(
			h.trace(req.code, req.trace.heap === 'all', req.trace.maxSteps ?? MAX_TRACE_STEPS)
		) as Trace;
		const { error } = trace;
		return {
			stdout: out.text(),
			stderr: err.text(),
			error,
			expr: null,
			files: files(),
			images: [],
			trace,
			checks: []
		};
	}
	const { error, expr, checks } = JSON.parse(
		h.run(
			req.code,
			req.scope,
			req.fresh ?? false,
			req.display ?? false,
			JSON.stringify(req.checks ?? []),
			req.quietInput ?? false
		)
	) as Pick<RunResult, 'error' | 'expr' | 'checks'>;
	return {
		stdout: out.text(),
		stderr: err.text(),
		error,
		expr,
		files: files(),
		images: JSON.parse(h.figures()),
		trace: null,
		checks
	};
}
