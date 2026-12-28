import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import en from '#lib/i18n/en.ts';
import de from '#lib/i18n/de.ts';
import { chapters } from '#lib/modules/chapters.ts';
import { hasVenvPython, runPrograms } from '#lib/python/testing.ts';
import { checkMission, grade, sameOutput, type RunAll } from './check.ts';
import { missions, missionsOf } from './index.ts';
import type { FunctionMission, Mission } from './types.ts';

const runAll: RunAll = (reqs) => runPrograms(reqs);
const langs = ['en', 'de'] as const;

describe('missions', () => {
	it('have unique ids of the form <chapter>-<slug>, in a known chapter', () => {
		const ids = missions.map((m) => m.id);
		expect(new Set(ids).size).toBe(ids.length);
		for (const m of missions) {
			expect(chapters.map((c) => c.id)).toContain(m.chapter);
			expect(m.id).toMatch(new RegExp(`^${m.chapter}-[a-z0-9-]+$`));
		}
	});

	it('cover chapters 0–3 and 7 (Phase 2)', () => {
		for (const c of ['start', 'values', 'decisions', 'loops', 'functions'])
			expect(missionsOf(c).length, c).toBeGreaterThanOrEqual(2);
	});

	it('have text in both languages, 1–3 hints and something to check', () => {
		for (const m of missions) {
			for (const lang of langs) {
				for (const text of [m.title, m.task, m.success, ...m.hints])
					expect(text[lang].trim(), `${m.id} ${lang}`).not.toBe('');
			}
			expect(m.hints.length, m.id).toBeGreaterThanOrEqual(1);
			expect(m.hints.length, m.id).toBeLessThanOrEqual(3);
			if (m.kind === 'io') expect(m.cases.length, m.id).toBeGreaterThan(0);
			else expect(m.checks.length, m.id).toBeGreaterThanOrEqual(2);
		}
	});

	it('never mention certification', () => {
		const words = /\b(PCEP|PCAP|exam|Prüfung|objective)\b/i;
		for (const m of missions)
			for (const lang of langs)
				for (const text of [m.title, m.task, m.success, ...m.hints])
					expect(text[lang], m.id).not.toMatch(words);
		for (const dict of [en, de])
			for (const [key, text] of Object.entries(dict))
				if (key.startsWith('missions.')) expect(text, key).not.toMatch(words);
	});
});

describe('grade', () => {
	const io: Mission = {
		id: 'start-x',
		chapter: 'start',
		kind: 'io',
		title: { en: 'x', de: 'x' },
		task: { en: 'x', de: 'x' },
		starter: '',
		solution: '',
		hints: [{ en: 'x', de: 'x' }],
		success: { en: 'x', de: 'x' },
		cases: [{ stdin: '1\n', stdout: 'a\n', writes: { 'out.txt': 'b' } }]
	};
	const result = {
		stdout: 'a  \n\n',
		stderr: '',
		error: null,
		expr: null,
		files: { 'out.txt': 'b' },
		images: [],
		trace: null,
		checks: []
	};

	it('ignores trailing spaces and blank lines at the end', () => {
		expect(sameOutput('a  \nb\n\n', 'a\nb')).toBe(true);
		expect(sameOutput('a\n\nb', 'a\nb')).toBe(false);
		expect(grade(io, [result]).passed).toBe(true);
	});

	it('reports a timeout as such', () => {
		const error = { type: 'Timeout', message: 'stopped', line: null, traceback: '' };
		const report = grade(io, [{ ...result, error }]);
		expect(report.rows[0]!.details[0]).toEqual({ kind: 'timeout' });
	});

	it('reports wrong output and missing files', () => {
		const report = grade(io, [{ ...result, stdout: 'z\n', files: {} }]);
		expect(report.passed).toBe(false);
		expect(report.rows[0]!.stdin).toBe('1\n');
		expect(report.rows[0]!.details).toEqual([
			{ kind: 'printed', got: 'z\n', want: 'a\n' },
			{ kind: 'missingFile', name: 'out.txt' }
		]);
	});
});

describe.skipIf(!hasVenvPython())('missions in .venv', () => {
	it.each(missions.map((m) => [m.id, m] as const))('%s: the solution passes', async (_, m) => {
		const report = await checkMission(m, m.solution, runAll);
		expect(report.error).toBeNull();
		expect(report.rows.filter((r) => !r.passed)).toEqual([]);
		expect(report.passed).toBe(true);
	});

	it.each(missions.map((m) => [m.id, m] as const))('%s: the starter does not', async (_, m) => {
		expect((await checkMission(m, m.starter, runAll)).passed).toBe(false);
	});

	it('the grader explains what went wrong in a function mission', async () => {
		const m = missions.find((m) => m.id === 'functions-fahrenheit') as FunctionMission;
		const starter = await checkMission(m, m.starter, runAll);
		expect(starter.rows[0]!.details).toEqual([{ kind: 'returned', got: 'None', want: '212.0' }]);
		const int = await checkMission(m, 'def fahrenheit(c):\n    return c * 9 // 5 + 32\n', runAll);
		expect(int.rows[0]!.details).toEqual([{ kind: 'returned', got: '212', want: '212.0' }]);
		// Equal values of another type (True == 1) fail too.
		const bool = await checkMission(
			{ ...m, checks: [{ call: 'fahrenheit(0)', expect: '1' }] },
			'def fahrenheit(c):\n    return True\n',
			runAll
		);
		expect(bool.rows[0]!.details).toEqual([{ kind: 'returned', got: 'True', want: '1' }]);
		const missing = await checkMission(m, 'x = 1\n', runAll);
		expect(missing.rows[0]!.details[0]).toEqual({
			kind: 'raised',
			error: "NameError: name 'fahrenheit' is not defined"
		});
		const broken = await checkMission(m, 'def fahrenheit(c)\n    return c\n', runAll);
		expect(broken.error?.type).toBe('SyntaxError');
		expect(broken.rows).toEqual([]);
	});

	it('input() shows no prompt and no echo while checking', () => {
		const [r] = runPrograms([
			{ code: 'x = input("Name: ")\nprint(x)', stdin: 'Ada\n', quietInput: true }
		]);
		expect(r!.stdout).toBe('Ada\n');
	});

	it('checks see what a call prints and what it raises', () => {
		const [r] = runPrograms([
			{
				code: 'def f(x):\n    print("got", x)\n    return 1 / x\n',
				checks: [
					{ call: 'f(2)', expect: '0.5', prints: 'got 2' },
					{ call: 'f(0)', raises: 'ZeroDivisionError' },
					{ call: 'f(1)', raises: 'ValueError' }
				]
			}
		]);
		expect(r!.checks.map((c) => c.passed)).toEqual([true, true, false]);
		expect(r!.checks[0]!.printed).toBe('got 2\n');
		expect(r!.stdout).toBe('');
	});

	it('solutions and starters follow PEP 8', () => {
		const dir = mkdtempSync(join(tmpdir(), 'pythonlab-missions-'));
		try {
			const files = missions.flatMap((m) =>
				(['solution', 'starter'] as const).map((part) => {
					const file = join(dir, `${m.id}__${part}.py`);
					writeFileSync(file, m[part]);
					return file;
				})
			);
			let out = '';
			try {
				execFileSync(resolve('.venv/bin/python'), ['-m', 'pycodestyle', ...files], {
					encoding: 'utf8'
				});
			} catch (e) {
				out = (e as { stdout?: string }).stdout ?? String(e);
			}
			expect(out.replaceAll(`${dir}/`, '')).toBe('');
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	});
});
