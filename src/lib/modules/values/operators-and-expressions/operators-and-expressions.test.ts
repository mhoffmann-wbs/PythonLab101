import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet, traceSnippets } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panel, the Predict,
// the TryThis tasks and the common mistakes.
const total = (step: TraceStep) => {
	const b = step.frames[0]!.vars.find((v) => v.name === 'total')!;
	if (!('ref' in b.value)) throw new Error('total is drawn inline');
	const ref = b.value.ref;
	const o = step.heap.find((x) => x.id === ref) as HeapObject & { repr: string };
	return { id: o.id, repr: o.repr };
};

describe('values/operators-and-expressions step-through', () => {
	const steps = traces.traces.total.steps as TraceStep[];

	it('total is 0, 5, 8, 16: every augmented assignment moves it to a new object', () => {
		const seen = steps.slice(1, 5).map(total);
		expect(seen.map((s) => s.repr)).toEqual(['0', '5', '8', '16']);
		expect(new Set(seen.map((s) => s.id)).size).toBe(4);
	});

	it('the old objects vanish from the picture', () => {
		const reprs = steps[4]!.heap.map((o) => (o as { repr: string }).repr);
		expect(reprs).toEqual(['16']);
	});

	it('print(total) prints 16', () => {
		expect(steps.map((s) => s.out).join('')).toBe('16\n');
	});
});

describe.skipIf(!hasVenvPython())('values/operators-and-expressions (Python in .venv)', () => {
	it('the table of operators', () => {
		expect(runSnippet('print(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 // 2, 7 % 2, 7 ** 2)')).toBe(
			'9 5 14 3.5 3 1 49\n'
		);
	});

	it('/ always gives a float, int operands give an int, % tests even/odd', () => {
		expect(runSnippet('print(8 / 2, 10 / 5)')).toBe('4.0 2.0\n');
		expect(
			runSnippet(
				'print(*[type(f(7, 2)).__name__ for f in (int.__add__, int.__sub__, int.__mul__, int.__floordiv__, int.__mod__, int.__pow__)])'
			)
		).toBe('int int int int int int\n');
		expect(runSnippet('print(2 ** -1, 2 ** 0)')).toBe('0.5 1\n');
		expect(runSnippet('print(4 % 2, 7 % 2)')).toBe('0 1\n');
	});

	it('share: 3.4, 3, 2, 289', () => {
		expect(runProgram(examples.share).stdout).toBe('3.4\n3\n2\n289\n');
		expect(runSnippet('print(17 // 5, 17 % 5)')).toBe('3 2\n');
	});

	it('TryThis: with people = 4, 4 each and 1 left over', () => {
		expect(runSnippet('print(17 // 4, 17 % 4)')).toBe('4 1\n');
	});

	it('negative numbers: // rounds down, % follows', () => {
		expect(runSnippet('print(-7 // 2, -7 % 2, -3 // 2)')).toBe('-4 1 -2\n');
	});

	it('precedence: 14, 20, -4; left to right; ** right to left', () => {
		expect(runProgram(examples.predict).stdout).toBe('14\n20\n-4\n');
		expect(runSnippet('print(10 - 4 - 3)')).toBe('3\n');
		expect(runSnippet('print(-2 ** 2, (-2) ** 2, -(2 ** 2))')).toBe('-4 4 -4\n');
		expect(runSnippet('print(2 ** 3 ** 2, 2 ** (3 ** 2), (2 ** 3) ** 2)')).toBe('512 512 64\n');
	});

	it('augmented assignment is the same as x = x + 5, for every operator', () => {
		const ops = ['+', '-', '*', '/', '//', '%', '**'];
		const code = ops
			.map((op) => `a = 7\na ${op}= 2\nb = 7\nb = b ${op} 2\nprint(a == b)`)
			.join('\n');
		expect(runSnippet(code)).toBe('True\n'.repeat(ops.length));
	});

	it('TryThis: total **= 2 ends at 64 ((0 + 5 + 3) ** 2)', () => {
		const [trace] = traceSnippets([
			{ ...specs.total, code: specs.total.code.replace('total *= 2', 'total **= 2') }
		]);
		expect(trace!.steps.map((s) => s.out).join('')).toBe('64\n');
	});

	it('helpers: round, abs, min, max, divmod; round(x) is an int, round(x, 2) a float', () => {
		expect(runProgram(examples.helpers).stdout).toBe('23.46\n23\n7\n2 9\n(3, 2)\n');
		expect(
			runSnippet('print(round(3.14159, 2), round(3.7), abs(-7), min(4, 9, 2), max(4, 9, 2))')
		).toBe('3.14 4 7 2 9\n');
		expect(runSnippet('print(type(round(23.456)).__name__, type(round(23.456, 2)).__name__)')).toBe(
			'int float\n'
		);
		expect(runSnippet('print(divmod(17, 5) == (17 // 5, 17 % 5))')).toBe('True\n');
	});

	it('round: halfway goes to the even number; Predict 8 8 / 2.5 -3', () => {
		expect(runSnippet('print(round(2.5), round(3.5))')).toBe('2 4\n');
		expect(runProgram(examples.predictRound).stdout).toBe('8 8\n2.5 -3\n');
	});

	it('mistakes: round(0.1 + 0.2, 2) is 0.3; round keeps no trailing zeros', () => {
		expect(runSnippet('print(round(0.1 + 0.2, 2))')).toBe('0.3\n');
		expect(runSnippet('print(round(5.0, 2))')).toBe('5.0\n');
	});

	it('strings: + joins, * repeats, - is an error', () => {
		expect(runSnippet('print("ab" + "cd", "ab" * 3)')).toBe('abcd ababab\n');
		const last = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
		expect(last('print("ab" - "a")')).toBe(
			"TypeError: unsupported operand type(s) for -: 'str' and 'str'"
		);
	});

	it('mistakes: float error, / is a float, division by zero, text plus number', () => {
		expect(runSnippet('print(0.1 + 0.2)')).toBe('0.30000000000000004\n');
		const last = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
		for (const code of ['1 / 0', '1 // 0', '1 % 0'])
			expect(last(code)).toBe('ZeroDivisionError: division by zero');
		expect(last('print("3" + 4)')).toBe('TypeError: can only concatenate str (not "int") to str');
		expect(runSnippet('print(int("3") + 4)')).toBe('7\n');
	});
});
