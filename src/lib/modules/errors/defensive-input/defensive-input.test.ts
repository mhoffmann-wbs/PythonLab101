import { describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string, stdin = '') =>
	runProgram(code, { stdin }).error!.traceback.trimEnd().split('\n').at(-1);

describe('errors/defensive-input step-through', () => {
	const steps = traces.traces.order.steps as TraceStep[];
	const names = (i: number) => steps[i]!.frames[0]!.vars.map((v) => v.name);
	const repr = (i: number, name: string) =>
		(steps[i]!.frames[0]!.vars.find((v) => v.name === name)!.value as { repr: string }).repr;

	it('has sixteen steps', () => {
		expect(steps).toHaveLength(16);
	});

	it('the first answer is the text abc and int fails on line 4, with no cups assigned', () => {
		expect(specs.order.stdin).toBe('abc\n3\n');
		expect(repr(3, 'text')).toBe("'abc'");
		expect(steps[4]!.event).toBe('exception');
		expect(steps[4]!.line).toBe(4);
		expect(names(4)).toEqual(['text']);
	});

	it('except, print and continue run, then the loop starts again with text still abc', () => {
		expect(steps.slice(5, 9).map((s) => s.line)).toEqual([5, 6, 7, 1]);
		expect(repr(8, 'text')).toBe("'abc'");
		expect(steps[7]!.out).toContain('Please type a whole number.\n');
	});

	it('the second round reads 3, cups is 3, break leaves the loop, last output line', () => {
		expect(repr(10, 'text')).toBe("'3'");
		expect(repr(12, 'cups')).toBe('3');
		expect(steps[13]!.line).toBe(9);
		expect(steps[15]!.out.endsWith('Ordering 3 cups.\n')).toBe(true);
	});
});

describe.skipIf(!hasVenvPython())('errors/defensive-input (Python in .venv)', () => {
	const order = (stdin: string, code = examples.order) => runProgram(code, { stdin }).stdout;

	it('order: abc, 15, 3 shows both hints and orders 3 cups', () => {
		const out = order('abc\n15\n3\n');
		expect(out).toContain('Please type a whole number.');
		expect(out).toContain('Please choose a number from 1 to 10.');
		expect(out.trimEnd().split('\n').at(-1)).toContain('Ordering 3 cups.');
		expect(out.match(/How many cups/g)).toHaveLength(3);
	});

	it('TryThis: 0 then 4 asks again and orders 4; with 0 allowed, 0 is accepted', () => {
		const out = order('0\n4\n');
		expect(out).toContain('Please choose a number from 1 to 10.');
		expect(out.trimEnd().split('\n').at(-1)).toContain('Ordering 4 cups.');
		const out0 = order('0\n', examples.order.replace('1 <= cups', '0 <= cups'));
		expect(out0.match(/How many cups/g)).toHaveLength(1);
		expect(out0.trimEnd().split('\n').at(-1)).toContain('Ordering 0 cups.');
	});

	it('parse: the output the text states', () => {
		expect(runProgram(examples.parse).stdout).toBe(
			"'4' becomes 4\n'ten' is not a valid quantity\n'12' is not a valid quantity\n"
		);
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('5\n7\nNone\nNone\nNone\n');
	});

	it('assert: the first call prints 3.0, the second ends with the AssertionError line', () => {
		const r = runProgram(examples.assertion);
		expect(r.stdout).toBe('3.0\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			'AssertionError: average needs at least one price'
		);
	});

	it('assert without the check gives the division error the text names', () => {
		const code = examples.assertion.replace(/ {4}assert.*\n/, '');
		expect(lastLine(code)).toBe('ZeroDivisionError: division by zero');
	});

	it('python -O skips the assert: 3.0, then ZeroDivisionError', () => {
		const r = spawnSync(resolve('.venv/bin/python'), ['-O', '-c', examples.assertion], {
			encoding: 'utf8'
		});
		expect(r.stdout).toBe('3.0\n');
		expect(r.stderr.trimEnd().split('\n').at(-1)).toBe('ZeroDivisionError: division by zero');
		expect(r.status).toBe(1);
	});

	it('TryThis: average([5]) no longer stops and prints 5.0', () => {
		expect(runProgram(examples.assertion.replace('average([])', 'average([5])')).stdout).toBe(
			'3.0\n5.0\n'
		);
	});

	it('mistakes: only int stops at abc, only the range check crashes, isdigit, empty message', () => {
		expect(lastLine('cups = int(input())', 'abc\n')).toBe(
			"ValueError: invalid literal for int() with base 10: 'abc'"
		);
		expect(lastLine('cups = int(input())\nprint(1 <= cups <= 10)', 'abc\n')).toBe(
			"ValueError: invalid literal for int() with base 10: 'abc'"
		);
		expect(runProgram('print("-2".isdigit(), "3.5".isdigit())').stdout).toBe('False False\n');
		expect(lastLine('x = 0\nassert x > 0')).toBe('AssertionError');
		expect(lastLine('x = 0\nassert x > 0, "x must be positive"')).toBe(
			'AssertionError: x must be positive'
		);
	});

	it('mistakes: a loop whose every path continues never ends (stops at the end of stdin)', () => {
		const code = 'while True:\n    text = input("? ")\n    continue\n    break';
		expect(lastLine(code, 'a\nb\n')).toBe('EOFError: EOF when reading a line');
	});
});
