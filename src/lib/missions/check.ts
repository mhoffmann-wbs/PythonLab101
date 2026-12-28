// Grades a mission attempt by running it (ported from PCEP_prep's exercises/check.ts). The runner
// is passed in, so the page uses the worker and missions.test.ts uses .venv. The details are
// data, so the page words them in either language.
import { TIMEOUT_TYPE } from '#lib/python/explain.ts';
import type { PyError, RunRequest, RunResult } from '#lib/python/protocol.ts';
import type { Mission } from './types.ts';

/** Runs the requests in order (a mission's cases, or its one run with checks). */
export type RunAll = (reqs: RunRequest[]) => Promise<RunResult[]> | RunResult[];

/** Why one row failed. Values are reprs or text as Python printed it. */
export type Detail =
	| { kind: 'raised'; error: string }
	/** The run hit the time limit (an endless loop, usually). */
	| { kind: 'timeout' }
	| { kind: 'raisedInstead'; error: string; expected: string }
	| { kind: 'notRaised'; expected: string }
	| { kind: 'returned'; got: string; want: string }
	| { kind: 'wrongType'; got: string; want: string }
	| { kind: 'printed'; got: string; want: string }
	| { kind: 'missingFile'; name: string }
	| { kind: 'fileText'; name: string; got: string; want: string };

export interface CheckRow {
	/** What was tried: the call, or the lines typed (null: the only run, without input). */
	call: string | null;
	stdin: string | null;
	passed: boolean;
	details: Detail[];
}

export interface CheckReport {
	passed: boolean;
	rows: CheckRow[];
	/** The program itself raised (for a `function` mission the checks then can't run). */
	error: PyError | null;
}

/** Output compared line by line, ignoring trailing spaces and blank lines at the end (as the harness does). */
export const sameOutput = (a: string, b: string) => {
	const lines = (s: string) =>
		s
			.replace(/\r\n/g, '\n')
			.trimEnd()
			.split('\n')
			.map((l) => l.trimEnd())
			.join('\n');
	return lines(a) === lines(b);
};

/** The requests that grade `code`: one run with the checks, or one run per case. */
export function checkRequests(mission: Mission, code: string): RunRequest[] {
	const base = { code, files: mission.files, quietInput: true, interactive: false };
	return mission.kind === 'function'
		? [{ ...base, checks: mission.checks }]
		: mission.cases.map((c) => ({ ...base, stdin: c.stdin ?? '' }));
}

/** The report for the results of `checkRequests(mission, …)`. */
export function grade(mission: Mission, results: RunResult[]): CheckReport {
	if (mission.kind === 'function') {
		const result = results[0]!;
		if (result.error) return { passed: false, rows: [], error: result.error };
		const rows = result.checks.map((r, i): CheckRow => {
			const check = mission.checks[i]!;
			const details: Detail[] = [];
			if (!r.passed) {
				if (check.raises)
					details.push(
						r.error
							? { kind: 'raisedInstead', error: r.error, expected: check.raises }
							: { kind: 'notRaised', expected: check.raises }
					);
				else if (r.error) details.push({ kind: 'raised', error: r.error });
				else {
					if (r.want !== null && r.want !== r.got)
						details.push({ kind: 'returned', got: r.got ?? '', want: r.want });
					else if (r.want !== null)
						details.push({ kind: 'wrongType', got: r.got ?? '', want: r.want });
					if (check.prints !== undefined && !sameOutput(r.printed, check.prints))
						details.push({ kind: 'printed', got: r.printed, want: check.prints });
				}
			}
			return { call: r.call, stdin: null, passed: r.passed, details };
		});
		return { passed: rows.length > 0 && rows.every((r) => r.passed), rows, error: null };
	}

	let firstError: PyError | null = null;
	const rows = mission.cases.map((c, i): CheckRow => {
		const result = results[i]!;
		const details: Detail[] = [];
		if (result.error) {
			firstError ??= result.error;
			details.push(
				result.error.type === TIMEOUT_TYPE
					? { kind: 'timeout' }
					: { kind: 'raised', error: `${result.error.type}: ${result.error.message}` }
			);
		}
		if (!sameOutput(result.stdout, c.stdout))
			details.push({ kind: 'printed', got: result.stdout, want: c.stdout });
		for (const [name, text] of Object.entries(c.writes ?? {})) {
			const written = result.files[name];
			if (written === undefined) details.push({ kind: 'missingFile', name });
			else if (written !== text)
				details.push({ kind: 'fileText', name, got: written ?? '', want: text });
		}
		return { call: null, stdin: c.stdin ?? null, passed: details.length === 0, details };
	});
	return { passed: rows.every((r) => r.passed), rows, error: firstError };
}

/** Runs and grades `code` against the mission. */
export async function checkMission(
	mission: Mission,
	code: string,
	runAll: RunAll
): Promise<CheckReport> {
	return grade(mission, await runAll(checkRequests(mission, code)));
}
