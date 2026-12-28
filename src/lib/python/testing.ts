// Node-only: runs Python the way the Python panel does, in the project's .venv (CPython 3.14, the
// version Pyodide runs). Never import this from app code.
//
//   describe.skipIf(!hasVenvPython())('python', () => { … runSnippet(code) … })

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { RunRequest, RunResult } from './protocol.ts';
import type { Trace, TraceFile, TraceSpec } from './traceTypes.ts';

const PYTHON = resolve('.venv/bin/python');

/** True when .venv exists with Python 3.14 (set up as in CLAUDE.md); tests skip otherwise. */
export function hasVenvPython(): boolean {
	if (!existsSync(PYTHON)) return false;
	try {
		execFileSync(PYTHON, ['-c', 'import sys; assert sys.version_info[:2] == (3, 14)']);
		return true;
	} catch {
		return false;
	}
}

export interface SnippetOptions {
	/** Files in the working directory (name → text), as a panel's `files`. */
	files?: Record<string, string>;
	/** Lines fed to stdin, for code that calls input(). */
	stdin?: string;
}

function withDir<T>(files: Record<string, string>, fn: (cwd: string) => T): T {
	const cwd = mkdtempSync(resolve(tmpdir(), 'pythonlab-'));
	try {
		for (const [name, data] of Object.entries(files)) writeFileSync(join(cwd, name), data);
		return fn(cwd);
	} finally {
		rmSync(cwd, { recursive: true, force: true });
	}
}

/**
 * stdout of `code`, run in a fresh temporary directory holding `files` (as in the browser), so a
 * snippet that writes a file leaves the repo clean. Throws if the code raises.
 */
export function runSnippet(code: string, { files = {}, stdin = '' }: SnippetOptions = {}): string {
	return withDir(files, (cwd) =>
		execFileSync(PYTHON, ['-c', code], {
			cwd,
			input: stdin,
			encoding: 'utf8',
			timeout: 60_000,
			stdio: ['pipe', 'pipe', 'pipe'] // keep stderr out of the test log; runFailing reads it
		})
	);
}

/** stdout and stderr of `code` that is expected to fail (e.g. to pin an error message). */
export function runFailing(
	code: string,
	options: SnippetOptions = {}
): { stdout: string; stderr: string } {
	try {
		const stdout = runSnippet(code, options);
		throw new Error(`expected the code to fail, but it printed:\n${stdout}`);
	} catch (e) {
		const err = e as { stdout?: string; stderr?: string; status?: number };
		if (err.status === undefined) throw e;
		return { stdout: err.stdout ?? '', stderr: err.stderr ?? '' };
	}
}

const pythonSource = (name: string) =>
	readFileSync(fileURLToPath(new URL(`./${name}`, import.meta.url)), 'utf8');

/** One run as the browser does it (python/harness.py), with what it returns. */
export type Program = Omit<RunRequest, 'interactive'>;

const DRIVER = String.raw`
import contextlib, io, json, os, shutil, sys, tempfile

jobs = json.loads(sys.stdin.read())
work = os.path.realpath(tempfile.mkdtemp(prefix="pythonlab-"))
lab_init(work)
outcomes = []
for job in jobs:
    lab_reset(json.dumps(job.get("files", {})))
    sys.stdin = io.StringIO(job.get("stdin", ""))
    out, err = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        lab_prepare(job["code"])
        result = json.loads(lab_run(
            job["code"], job.get("scope"), job.get("fresh", False), job.get("display", False),
            json.dumps(job.get("checks", [])), job.get("quietInput", False)))
        files = json.loads(lab_files())
        images = json.loads(lab_figures())
    outcomes.append({"stdout": out.getvalue(), "stderr": err.getvalue(), **result, "files": files, "images": images, "trace": None})
os.chdir("/")
shutil.rmtree(work)
print(json.dumps(outcomes))
`;

/**
 * Runs programs in one `.venv` Python process with the browser's harness (python/harness.py): each
 * as main.py with fresh globals, or as a cell in its `scope` (runs with the same scope share
 * variables, as in the sandbox). stdout reads like a terminal: input()'s prompt, then the line read.
 */
export function runPrograms(jobs: Program[]): RunResult[] {
	return JSON.parse(
		execFileSync(PYTHON, ['-c', `${pythonSource('harness.py')}\n${DRIVER}`], {
			input: JSON.stringify(jobs),
			encoding: 'utf8',
			timeout: 120_000,
			maxBuffer: 64 * 1024 * 1024
		})
	);
}

/** `runPrograms` for one program. */
export function runProgram(code: string, options: Omit<Program, 'code'> = {}): RunResult {
	return runPrograms([{ code, ...options }])[0]!;
}

const TRACE_DRIVER = String.raw`
import contextlib, io, json, os, shutil, sys, tempfile
specs = json.loads(sys.stdin.read())
work = os.path.realpath(tempfile.mkdtemp(prefix="pythonlab-"))
lab_init(work)
traces = []
for spec in specs:
    lab_reset(json.dumps(spec.get("files", {})))
    sys.stdin = io.StringIO(spec.get("stdin", ""))
    with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
        trace = lab_trace(spec["code"], spec.get("heap") == "all", spec.get("maxSteps", MAX_STEPS))
    traces.append(json.loads(trace))
os.chdir("/")
shutil.rmtree(work)
print(json.dumps(traces))
`;

/** Step-throughs of snippets, recorded by python/trace.py in `.venv` (as gen_traces.mjs does). */
export function traceSnippets(specs: TraceSpec[]): Trace[] {
	const source = `${pythonSource('harness.py')}\n${pythonSource('trace.py')}\n${TRACE_DRIVER}`;
	return JSON.parse(
		execFileSync(PYTHON, ['-c', source], {
			input: JSON.stringify(specs),
			// A fixed hash seed: sets of strings iterate in the same order on every run.
			env: { ...process.env, PYTHONHASHSEED: '0' },
			encoding: 'utf8',
			timeout: 120_000,
			maxBuffer: 256 * 1024 * 1024
		})
	);
}

/** The tracer's own source, so generated traces can tell when it changed. */
export const tracerSource = () => pythonSource('harness.py') + pythonSource('trace.py');

const sha = (text: string) => createHash('sha256').update(text).digest('hex').slice(0, 16);

/** The hashes a traces.generated.json must carry to be up to date. */
export const traceHashes = (specs: Record<string, TraceSpec>) => ({
	tracer: sha(tracerSource()),
	specs: Object.fromEntries(
		Object.entries(specs).map(([name, s]) => [name, sha(JSON.stringify(s))])
	)
});

/** Records a module's traces.ts snippets: the content of its traces.generated.json. */
export function buildTraceFile(specs: Record<string, TraceSpec>): TraceFile {
	const names = Object.keys(specs);
	const traces = traceSnippets(names.map((name) => specs[name]!));
	const hashes = traceHashes(specs);
	return {
		tracer: hashes.tracer,
		traces: Object.fromEntries(
			names.map((name, i) => [name, { spec: hashes.specs[name]!, ...traces[i]! }])
		)
	};
}

/** Every module folder with a traces.ts, relative to the repo root. */
export function traceModules(): string[] {
	const root = resolve('src/lib/modules');
	return readdirSync(root, { recursive: true, encoding: 'utf8' })
		.filter((path) => path.endsWith(`${sep}traces.ts`) || path === 'traces.ts')
		.map((path) => join('src/lib/modules', dirname(path)))
		.sort();
}
