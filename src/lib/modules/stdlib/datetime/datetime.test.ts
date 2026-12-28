import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('stdlib/datetime step-through', () => {
	const steps = traces.traces.loan.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const obj = (i: number, name: string) =>
		steps[i]!.heap.find((o) => o.id === ref(i, name)) as HeapObject & {
			type: string;
			repr: string;
		};

	it('has ten steps', () => {
		expect(steps).toHaveLength(10);
	});

	it('the imported names point at the two types', () => {
		expect(obj(1, 'date')).toMatchObject({ kind: 'class', name: 'date' });
		expect(obj(1, 'timedelta')).toMatchObject({ kind: 'class', name: 'timedelta' });
	});

	it('a date and a timedelta, then a new date; borrowed is unchanged', () => {
		expect(obj(3, 'borrowed')).toMatchObject({ type: 'date', repr: 'datetime.date(2026, 12, 28)' });
		expect(obj(3, 'loan')).toMatchObject({
			type: 'timedelta',
			repr: 'datetime.timedelta(days=21)'
		});
		expect(obj(4, 'due')).toMatchObject({ type: 'date', repr: 'datetime.date(2027, 1, 18)' });
		expect(ref(4, 'due')).not.toBe(ref(4, 'borrowed'));
		expect(obj(4, 'borrowed').repr).toBe('datetime.date(2026, 12, 28)');
		expect(steps[5]!.out).toBe('2027-01-18\n');
	});

	it('the difference is a timedelta of 14 days', () => {
		expect(obj(7, 'left')).toMatchObject({
			type: 'timedelta',
			repr: 'datetime.timedelta(days=14)'
		});
		expect(steps.map((s) => s.out).join('')).toBe('2027-01-18\n14\nTrue\n');
	});
});

describe.skipIf(!hasVenvPython())('stdlib/datetime (Python in .venv)', () => {
	it('parts: print, repr, attributes, weekday', () => {
		expect(runProgram(examples.parts).stdout).toBe(
			'2026-12-28\ndatetime.date(2026, 12, 28)\n2026 12 28\n0 1\n'
		);
	});

	it('text: strftime, isoformat, equality, f-string', () => {
		expect(runProgram(examples.text).stdout).toBe(
			'28.12.2026\n2026-12-28\nTrue\nDue on 28.12.2026\n'
		);
	});

	it('invalid: leap year works, other year fails', () => {
		const r = runProgram(examples.invalid);
		expect(r.stdout).toBe('2028-02-29\n');
		expect(lastLine(examples.invalid)).toBe(
			'ValueError: day 29 must be in range 1..28 for month 2 in year 2027'
		);
	});

	it('clock: datetime', () => {
		expect(runProgram(examples.clock).stdout).toBe('2026-12-28 09:30:00\n9 30\nTrue\n09:30\n');
	});

	it('now: runs without error (no output is claimed)', () => {
		expect(runProgram(examples.now).error).toBeNull();
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('29\n2028-02-29\nFalse\n');
	});

	it('the loan trace and the timedelta text', () => {
		expect(runProgram(specs.loan.code).stdout).toBe('2027-01-18\n14\nTrue\n');
		expect(runProgram(`${specs.loan.code}\nprint(left)`).stdout.trimEnd().split('\n').at(-1)).toBe(
			'14 days, 0:00:00'
		);
	});

	it('TryThis: 14 days, and a late book', () => {
		const shorter = specs.loan.code.replace('days=21', 'days=14');
		expect(runProgram(shorter).stdout).toBe('2027-01-11\n7\nTrue\n');
		const late = specs.loan.code.replace('date(2027, 1, 4)', 'date(2027, 1, 30)');
		expect(runProgram(late).stdout).toBe('2027-01-18\n-12\nFalse\n');
	});

	it('mistakes', () => {
		expect(lastLine('from datetime import date\ndate("2026-12-28")')).toBe(
			"TypeError: 'str' object cannot be interpreted as an integer"
		);
		expect(lastLine('from datetime import date\ndate(2026, 05, 08)')).toBe(
			'SyntaxError: leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers'
		);
		expect(lastLine('import datetime\ndatetime.now()')).toBe(
			"AttributeError: module 'datetime' has no attribute 'now'"
		);
		expect(lastLine('import datetime\ndate(2026, 12, 28)')).toBe(
			"NameError: name 'date' is not defined"
		);
		expect(runProgram('from datetime import date\nprint(date(2026, 5, 8))').stdout).toBe(
			'2026-05-08\n'
		);
		expect(runProgram('import datetime\nprint(datetime.date(2026, 12, 28))').stdout).toBe(
			'2026-12-28\n'
		);
		expect(
			runProgram('from datetime import date\nprint((date(2026, 12, 28) - date(2026, 12, 20)).days)')
				.stdout
		).toBe('8\n');
	});
});
