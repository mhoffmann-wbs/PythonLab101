// Node-only: runs Python the way the Python panel does, in the project's .venv (CPython 3.14, the
// version Pyodide runs). Never import this from app code.
//
//   describe.skipIf(!hasVenvPython())('python', () => { … runSnippet(code) … })

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { RunRequest, RunResult } from './protocol.ts';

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

/** One run as the browser does it (python/harness.py), with what it returns. */
export type Program = Omit<RunRequest, 'interactive'>;

const DRIVER = String.raw`
import contextlib, io, json, os, shutil, sys, tempfile


class EchoIn(io.StringIO):
    """stdin that echoes every line read into stdout, as the browser's runtime does."""

    def readline(self, *args):
        line = super().readline(*args)
        if line:
            sys.stdout.write(line if line.endswith("\n") else line + "\n")
        return line


jobs = json.loads(sys.stdin.read())
work = os.path.realpath(tempfile.mkdtemp(prefix="pythonlab-"))
lab_init(work)
outcomes = []
for job in jobs:
    lab_reset(json.dumps(job.get("files", {})))
    sys.stdin = EchoIn(job.get("stdin", ""))
    out, err = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        lab_prepare(job["code"])
        result = json.loads(lab_run(job["code"], job.get("scope"), job.get("fresh", False), job.get("display", False)))
        files = json.loads(lab_files())
        images = json.loads(lab_figures())
    outcomes.append({"stdout": out.getvalue(), "stderr": err.getvalue(), **result, "files": files, "images": images})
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
	const harness = readFileSync(fileURLToPath(new URL('./harness.py', import.meta.url)), 'utf8');
	return JSON.parse(
		execFileSync(PYTHON, ['-c', `${harness}\n${DRIVER}`], {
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
