// Page side of the Python runner (ported from PCAP_prep's client.ts). The worker, and with it
// Pyodide, is created on the first run, so none of it is in the initial bundle. Runs are queued one
// at a time; a run that exceeds the time limit terminates the worker, and the next run starts a
// fresh one. The clock starts when the program starts (not while Pyodide or packages download) and
// stops while the program waits for the reader to type a line for input().
import { TIMEOUT_TYPE } from './explain.ts';
import { canShareMemory, createInputBuffer, sendLine } from './inputChannel.ts';
import type { FromWorker, RunRequest, RunResult, ToWorker } from './protocol.ts';

export type RunnerStatus = 'idle' | 'loading' | 'ready' | 'running';

export interface RunOutcome extends RunResult {
	timedOut: boolean;
}

export interface ClientHooks {
	/** The code's packages are downloading. */
	onPackages?: () => void;
	/** The program starts. */
	onStart?: () => void;
	onStdout?: (text: string) => void;
	onStderr?: (text: string) => void;
	/** The program waits in input(); answer with `provideInput`. */
	onInputRequest?: () => void;
}

/** The parts of Worker the client uses, so tests can pass a fake. */
export interface WorkerLike {
	postMessage(message: ToWorker): void;
	terminate(): void;
	onmessage: ((event: MessageEvent<FromWorker>) => void) | null;
}

export const DEFAULT_TIMEOUT_MS = 5000;

const createWorker = (): WorkerLike =>
	new Worker(new URL('./pyodide.worker.ts', import.meta.url), { type: 'module' });

export class PythonRunner {
	status: RunnerStatus = 'idle';
	private worker: WorkerLike | null = null;
	private ready: Promise<void> | null = null;
	private handlers = new Map<number, (message: FromWorker) => void>();
	private nextId = 1;
	private queue: Promise<unknown> = Promise.resolve();
	private listeners = new Set<(status: RunnerStatus) => void>();
	private inputBuffer: SharedArrayBuffer | null = null;
	/** Restarts the clock of the run that waits for input, once it is answered. */
	private resumeAfterInput: (() => void) | null = null;

	constructor(
		private readonly create: () => WorkerLike = createWorker,
		readonly timeoutMs = DEFAULT_TIMEOUT_MS,
		/** input() can ask the reader while a program runs (needs cross-origin isolation). */
		readonly interactive = canShareMemory()
	) {}

	subscribe(listener: (status: RunnerStatus) => void) {
		this.listeners.add(listener);
		return () => void this.listeners.delete(listener);
	}

	private setStatus(status: RunnerStatus) {
		this.status = status;
		for (const listener of this.listeners) listener(status);
	}

	/** Starts loading Pyodide without running anything. */
	warmUp(): Promise<void> {
		if (!this.ready) {
			this.setStatus('loading');
			const worker = this.create();
			this.worker = worker;
			if (this.interactive) {
				this.inputBuffer = createInputBuffer();
				worker.postMessage({ type: 'init', inputBuffer: this.inputBuffer });
			}
			this.ready = new Promise((resolve, reject) => {
				worker.onmessage = ({ data }) => {
					if (data.type === 'ready') {
						this.setStatus('ready');
						resolve();
					} else if (data.type === 'failed') {
						this.reset();
						reject(new Error(`Python failed to load: ${data.message}`));
					} else this.handlers.get(data.id)?.(data);
				};
			});
		}
		return this.ready;
	}

	/** Whether a running program waits for a line from the reader. */
	get waitingForInput() {
		return this.resumeAfterInput !== null;
	}

	/** Answers the program waiting in input(): a line, or null to end the input (EOFError). */
	provideInput(line: string | null) {
		const resume = this.resumeAfterInput;
		if (!resume || !this.inputBuffer) return;
		this.resumeAfterInput = null;
		sendLine(this.inputBuffer, line);
		resume();
	}

	private reset() {
		this.worker?.terminate();
		this.worker = null;
		this.inputBuffer = null;
		this.resumeAfterInput = null;
		this.ready = null;
		this.handlers.clear();
		this.setStatus('idle');
	}

	run(req: RunRequest, hooks: ClientHooks = {}): Promise<RunOutcome> {
		const next = this.queue.then(() => this.runNow(req, hooks));
		this.queue = next.catch(() => {});
		return next;
	}

	private async runNow(req: RunRequest, hooks: ClientHooks): Promise<RunOutcome> {
		await this.warmUp();
		const id = this.nextId++;
		const stdout: string[] = [];
		const stderr: string[] = [];
		this.setStatus('running');
		return new Promise((resolve) => {
			let timer: ReturnType<typeof setTimeout> | undefined;
			const finish = (outcome: RunOutcome) => {
				clearTimeout(timer);
				this.resumeAfterInput = null;
				this.handlers.delete(id);
				if (this.worker) this.setStatus('ready');
				resolve(outcome);
			};
			const startClock = () => {
				timer = setTimeout(() => {
					this.reset();
					const seconds = this.timeoutMs / 1000;
					finish({
						stdout: stdout.join(''),
						stderr: stderr.join(''),
						error: {
							type: TIMEOUT_TYPE,
							message: `The program ran for more than ${seconds} seconds and was stopped.`,
							line: null,
							traceback: ''
						},
						expr: null,
						files: {},
						images: [],
						trace: null,
						checks: [],
						timedOut: true
					});
				}, this.timeoutMs);
			};
			this.handlers.set(id, (message) => {
				if (message.type === 'packages') hooks.onPackages?.();
				else if (message.type === 'start') {
					startClock();
					hooks.onStart?.();
				} else if (message.type === 'input') {
					clearTimeout(timer);
					this.resumeAfterInput = startClock;
					hooks.onInputRequest?.();
				} else if (message.type === 'stdout') {
					stdout.push(message.text);
					hooks.onStdout?.(message.text);
				} else if (message.type === 'stderr') {
					stderr.push(message.text);
					hooks.onStderr?.(message.text);
				} else if (message.type === 'done') finish({ ...message.result, timedOut: false });
			});
			this.worker!.postMessage({ type: 'run', id, req });
		});
	}
}

/** The app-wide runner. */
export const pythonRunner = new PythonRunner();
