import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const run = (code: string, stdin: string) => runProgram(code, { stdin }).stdout;
const lastLine = (code: string, stdin = '') =>
	runProgram(code, { stdin }).error!.traceback.trimEnd().split('\n').at(-1);
const MESSAGE = "invalid literal for int() with base 10: 'two'";

describe('errors/try-except step-through', () => {
	const steps = traces.traces.count.steps as TraceStep[];
	const globals = (i: number) => steps[i]!.frames[0]!.vars.map((b) => b.name);

	it('has nine steps', () => {
		expect(steps).toHaveLength(9);
	});

	it('input takes `two` and the try line itself does nothing', () => {
		expect(steps[2]!.line).toBe(3);
		expect(steps[2]!.out).toBe('How many cups? two\n');
		expect(globals(3)).toEqual(['price', 'text']);
		expect(steps[3]!.line).toBe(4);
	});

	it('line 4 raises the ValueError, count never gets a value', () => {
		expect(steps[4]!.event).toBe('exception');
		expect(steps[4]!.line).toBe(4);
		expect(steps[4]!.detail).toBe(`ValueError: ${MESSAGE}`);
		for (const s of steps) expect(s.frames[0]!.vars.map((b) => b.name)).not.toContain('count');
	});

	it('line 5 is never visited: the arrow goes to the except line (6), then 7, then 8', () => {
		expect(steps.filter((s) => s.event === 'line').map((s) => s.line)).toEqual([
			1, 2, 3, 4, 6, 7, 8
		]);
		expect(steps.map((s) => s.out).join('')).toBe(
			'How many cups? two\nThat is not a whole number.\nThanks\n'
		);
		expect(steps.at(-1)!.event).toBe('end');
	});

	it('with 2 typed, line 5 prints Total: 5.0 and the except block is skipped', () => {
		expect(run(specs.count.code, '2\n')).toBe('How many cups? 2\nTotal: 5.0\nThanks\n');
	});
});

describe.skipIf(!hasVenvPython())('errors/try-except (Python in .venv)', () => {
	it('bill panel: 4, two, 0', () => {
		expect(run(examples.several, '4\n')).toBe(
			'How many people share the bill? 4\nEach pays 3.0\nDone\n'
		);
		expect(run(examples.several, 'two\n')).toBe(
			`How many people share the bill? two\nProblem: ${MESSAGE}\nDone\n`
		);
		expect(run(examples.several, '0\n')).toBe(
			'How many people share the bill? 0\nNobody to share with.\nDone\n'
		);
	});

	it('tuple panel: two and 0 give the same text', () => {
		const text = 'Please type a whole number above zero.\nDone\n';
		expect(run(examples.pair, 'two\n')).toBe(`How many people share the bill? two\n${text}`);
		expect(run(examples.pair, '0\n')).toBe(`How many people share the bill? 0\n${text}`);
	});

	it('only ValueError named: two is handled, 0 stops the program before Done', () => {
		expect(run(examples.notCaught, 'two\n')).toBe(
			'How many people share the bill? two\nThat is not a whole number.\nDone\n'
		);
		const r = runProgram(examples.notCaught, { stdin: '0\n' });
		expect(r.stdout).toBe('How many people share the bill? 0\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			'ZeroDivisionError: division by zero'
		);
	});

	it('look before you leap: works for 2 and two, "-3" fools isdigit but not int', () => {
		expect(run(examples.look, '2\n')).toBe('How many cups? 2\nTotal: 5.0\n');
		expect(run(examples.look, 'two\n')).toBe('How many cups? two\nThat is not a whole number.\n');
		expect(runProgram('print("-3".isdigit(), int("-3"))').stdout).toBe('False -3\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('skipped x\nskipped 2.5\n14\n');
	});

	it('TryThis: without the ZeroDivisionError block, 0 stops the program', () => {
		const code = examples.several.replace(
			'except ZeroDivisionError:\n    print("Nobody to share with.")\n',
			''
		);
		expect(code).not.toContain('Nobody');
		expect(lastLine(code, '0\n')).toBe('ZeroDivisionError: division by zero');
	});

	it('TryThis: the message printed with an extra "!"', () => {
		const code = examples.several.replace(
			'print("Problem:", error)',
			'print("Problem:", error, "!")'
		);
		expect(run(code, 'abc\n')).toContain(
			"Problem: invalid literal for int() with base 10: 'abc' !\n"
		);
	});

	it('mistakes: count after a failed try, missing colon, bad indentation', () => {
		const code = `${specs.count.code}\nprint(count)`;
		expect(lastLine(code, 'two\n')).toMatch(/^NameError: name 'count' is not defined/);
		expect(lastLine('try:\n    x = 1\nexcept ValueError\n    x = 2')).toBe(
			"SyntaxError: expected ':'"
		);
		expect(lastLine('try:\n    x = 1\n  except ValueError:\n    x = 2')).toBe(
			'IndentationError: unindent does not match any outer indentation level'
		);
	});
});
