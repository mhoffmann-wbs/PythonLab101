// What a run asks for and returns, and the messages between the page (client.ts) and the Pyodide
// worker (pyodide.worker.ts). Ported from PCAP_prep.
import type { Trace, TraceSpec } from './traceTypes.ts';

export interface RunRequest {
	code: string;
	/** Files in the working directory before the run (name → text). */
	files?: Record<string, string>;
	/** Lines fed to input() first, one per line. */
	stdin?: string;
	/**
	 * When the stdin lines run out, input() asks the reader while the program runs (needs a
	 * cross-origin isolated page); otherwise it raises EOFError.
	 */
	interactive?: boolean;
	/**
	 * Run as a notebook cell in this namespace (sandbox): variables carry over between runs of the
	 * same scope. Without a scope the code runs as a script with fresh globals.
	 */
	scope?: string;
	/** Empty the scope first. */
	fresh?: boolean;
	/** Print the last expression's repr (only with a scope). */
	display?: boolean;
	/** Record a memory step-through instead of a plain run (scope is ignored). */
	trace?: Pick<TraceSpec, 'heap' | 'maxSteps'>;
}

export interface PyError {
	/** Exception class name, e.g. "NameError" (or "Timeout", see explain.ts). */
	type: string;
	message: string;
	/** Line in main.py, when known. */
	line: number | null;
	/** Traceback trimmed to the reader's own lines. */
	traceback: string;
}

export interface RunResult {
	stdout: string;
	stderr: string;
	error: PyError | null;
	/** Source of the last expression, for a run with a scope that ends with one. */
	expr: string | null;
	/** Files in the working directory after the run (null for binary files). */
	files: Record<string, string | null>;
	/** matplotlib figures as base64 PNGs. */
	images: string[];
	/** The step-through, for a run with `trace`. */
	trace: Trace | null;
}

export type ToWorker =
	| { type: 'run'; id: number; req: RunRequest }
	/** Shared memory for interactive input(), sent once when the page can share memory. */
	| { type: 'init'; inputBuffer: SharedArrayBuffer };

export type FromWorker =
	| { type: 'ready' }
	| { type: 'failed'; message: string }
	/** The code imports packages that are being downloaded. */
	| { type: 'packages'; id: number }
	/** The program starts (the clock starts here). */
	| { type: 'start'; id: number }
	| { type: 'stdout' | 'stderr'; id: number; text: string }
	/** The program waits in input() for the reader's line (see inputChannel.ts). */
	| { type: 'input'; id: number }
	| { type: 'done'; id: number; result: RunResult };
