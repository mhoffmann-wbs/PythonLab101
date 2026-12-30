import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panel, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('collections/tuples step-through', () => {
	const steps = traces.traces.record.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const repr = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'repr' in v ? v.repr : null;
	};
	const tuples = (i: number) => steps[i]!.heap.filter((o) => o.kind === 'tuple');

	it('the tuple is one heap object', () => {
		expect(ref(1, 'date')).not.toBeNull();
		expect(tuples(1)).toHaveLength(1);
	});

	it('unpacking makes three names for the items, still one tuple', () => {
		expect([repr(2, 'year'), repr(2, 'month'), repr(2, 'day')]).toEqual(['2026', '12', '28']);
		expect(tuples(2)).toHaveLength(1);
		expect(ref(2, 'date')).toBe(ref(1, 'date'));
	});

	it('next_day is a second tuple and date is untouched', () => {
		expect(tuples(3)).toHaveLength(2);
		expect(ref(3, 'next_day')).not.toBe(ref(3, 'date'));
		expect(ref(3, 'date')).toBe(ref(1, 'date'));
		expect(steps[4]!.out).toBe('(2026, 12, 29)\n');
	});

	it('the swap exchanges a and b', () => {
		expect([repr(6, 'a'), repr(6, 'b')]).toEqual(['1', '2']);
		expect([repr(7, 'a'), repr(7, 'b')]).toEqual(['2', '1']);
		expect(steps.map((s) => s.out).join('')).toBe('(2026, 12, 29)\n2 1\n');
	});
});

describe.skipIf(!hasVenvPython())('collections/tuples (Python in .venv)', () => {
	it('date panel prints what the text says', () => {
		expect(runProgram(examples.date).stdout).toBe('2026 28\n(12, 28)\n3 True\n28.12.2026\n');
	});

	it('Predict: the rotation of three names', () => {
		expect(runProgram(examples.predict).stdout).toBe('3 1 2\n');
	});

	it('trace code prints what the text says', () => {
		expect(runProgram(specs.record.code).stdout).toBe('(2026, 12, 29)\n2 1\n');
		expect(runProgram(`${specs.record.code}\nprint(date)`).stdout).toBe(
			'(2026, 12, 29)\n2 1\n(2026, 12, 28)\n'
		);
	});

	it('the comma makes the tuple', () => {
		const out = runProgram(
			[
				'point = 3, 4',
				'print(point, type(point).__name__)',
				'print(type((5)).__name__, type((5,)).__name__, type(()).__name__)',
				'print((5,), ())',
				'print(date := (2026, 12, 28))',
				'print(date[1:], type(date[1:]).__name__)'
			].join('\n')
		).stdout;
		expect(out).toBe('(3, 4) tuple\nint tuple tuple\n(5,) ()\n(2026, 12, 28)\n(12, 28) tuple\n');
	});

	it('TryThis: item assignment and wrong unpacking', () => {
		const lines = examples.date.split('\n');
		const assign = [lines[0], 'date[0] = 2027', ...lines.slice(1)].join('\n');
		expect(lastLine(assign)).toBe("TypeError: 'tuple' object does not support item assignment");
		const few = examples.date.replace('year, month, day = date', 'year, month = date');
		expect(lastLine(few)).toBe('ValueError: too many values to unpack (expected 2, got 3)');
	});

	it('starred: the first and the rest as a list; the last; an empty rest; two stars', () => {
		expect(runProgram(examples.starred).stdout).toBe('Ann [9, 7, 8]\n8\n5 []\n');
		expect(runProgram('*others, last = ("Ann", 9, 7, 8)\nprint(others)').stdout).toBe(
			"['Ann', 9, 7]\n"
		);
		expect(lastLine('a, *b, *c = 1, 2, 3')).toBe(
			'SyntaxError: multiple starred expressions in assignment'
		);
	});

	it('mistakes: append, too many names, index, new tuple, conversions', () => {
		const d = 'date = (2026, 12, 28)\n';
		expect(lastLine(`${d}date.append(1)`)).toBe(
			"AttributeError: 'tuple' object has no attribute 'append'"
		);
		expect(lastLine(`${d}a, b, c, e = date`)).toBe(
			'ValueError: not enough values to unpack (expected 4, got 3)'
		);
		expect(lastLine('a, b, c = (1, 2)')).toBe(
			'ValueError: not enough values to unpack (expected 3, got 2)'
		);
		expect(lastLine(`${d}date[5]`)).toBe('IndexError: tuple index out of range');
		expect(runProgram(`${d}date = (2027,) + date[1:]\nprint(date)`).stdout).toBe(
			'(2027, 12, 28)\n'
		);
		expect(runProgram(`${d}print(list(date), tuple([1, 2]))`).stdout).toBe(
			'[2026, 12, 28] (1, 2)\n'
		);
	});
});
