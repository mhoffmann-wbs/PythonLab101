// Node-only: runs Python the way the Python panel does, in the project's .venv (CPython 3.14, the
// version Pyodide runs). Never import this from app code.
//
//   describe.skipIf(!hasVenvPython())('python', () => { … runSnippet(code) … })

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { LAB_PY, type CellRun } from './capture.ts';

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

export interface CellJob {
	code: string;
	/** Namespace to run in; jobs with the same scope share variables, as runs in the browser do. */
	scope?: string;
	/** Start the scope empty. */
	fresh?: boolean;
	/** Print the last expression's repr, as the sandbox panel does. */
	display?: boolean;
}

export type CellOutcome =
	| ({ ok: true; stdout: string } & CellRun)
	| { ok: false; stdout: string; error: string; errorType: string };

const DRIVER = String.raw`
import contextlib, io, json, sys
jobs = json.loads(sys.stdin.read())
outcomes = []
for job in jobs:
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        ns = _lab_namespace(job.get("scope", "default"), job.get("fresh", False))
        result = json.loads(_lab_run(job["code"], ns, job.get("display", False)))
    outcomes.append({"ok": "error" not in result, "stdout": buf.getvalue(), **result})
print(json.dumps(outcomes))
`;

/** Runs cells in one `.venv` Python process, the way the browser's sandbox panel does (`_lab_run`). */
export function runCells(jobs: CellJob[]): CellOutcome[] {
	return withDir({}, (cwd) =>
		JSON.parse(
			execFileSync(PYTHON, ['-c', `${LAB_PY}\n${DRIVER}`], {
				cwd,
				input: JSON.stringify(jobs),
				encoding: 'utf8',
				timeout: 120_000,
				maxBuffer: 64 * 1024 * 1024
			})
		)
	);
}
