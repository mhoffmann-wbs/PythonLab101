import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.

const out = (code: string) => runProgram(code).stdout;
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('craft/else-finally-custom step-through', () => {
	const steps = traces.traces.order.steps as TraceStep[];

	it('has 16 steps; the ▶ visits lines 3, 7, 9 for "4" and 3, 5, 9 for "x"', () => {
		expect(steps).toHaveLength(16);
		const depth = (s: TraceStep) => s.frames.length;
		const inCheck = steps.filter((s) => depth(s) === 2 && s.event === 'line').map((s) => s.line);
		expect(inCheck).toEqual([2, 3, 7, 9, 2, 3, 4, 5, 9]);
	});

	it('the exception is raised in line 3 and the next step is the except line', () => {
		expect(steps[10]!.event).toBe('exception');
		expect(steps[10]!.line).toBe(3);
		expect(steps[10]!.detail).toBe("ValueError: invalid literal for int() with base 10: 'x'");
		expect(steps[11]!.line).toBe(4);
	});

	it('number points to 4 in the first call and does not exist in the second', () => {
		const names = (i: number) => steps[i]!.frames.at(-1)!.vars.map((v) => v.name);
		expect(names(4)).toContain('number');
		expect(names(13)).not.toContain('number');
	});

	it('prints what the text says', () => {
		expect(steps.map((s) => s.out).join('')).toBe(
			'got 4\ndone with 4\nnot a number\ndone with x\n'
		);
		expect(steps.at(-1)!.event).toBe('end');
	});
});

describe.skipIf(!hasVenvPython())('craft/else-finally-custom (Python in .venv)', () => {
	it('step-through code runs as traced', () => {
		expect(out(specs.order.code)).toBe('got 4\ndone with 4\nnot a number\ndone with x\n');
	});

	it('uncaught: finally prints before the ZeroDivisionError stops the program', () => {
		const r = runProgram(examples.uncaught);
		expect(r.stdout).toBe('cleaning up\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			'ZeroDivisionError: division by zero'
		);
	});

	it('divide: finally runs after each return', () => {
		expect(out(examples.divide)).toBe(
			'division worked\nfinally runs\n2.0\ncannot divide by zero\nfinally runs\nNone\n'
		);
	});

	it('TryThis: divide(1, "a") prints finally runs, then stops with a TypeError', () => {
		const code = examples.divide.replace('print(divide(1, 0))', 'print(divide(1, "a"))');
		const r = runProgram(code);
		expect(r.stdout).toBe('division worked\nfinally runs\n2.0\nfinally runs\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toMatch(/^TypeError: /);
	});

	it('an error in the else block is not caught by the except before it', () => {
		const code =
			'try:\n    n = int("4")\nexcept ZeroDivisionError:\n    print("x")\nelse:\n    print(n / 0)';
		expect(lastLine(code)).toBe('ZeroDivisionError: division by zero');
	});

	it('shop: narrower except first', () => {
		expect(out(examples.shop)).toBe(
			'sold tea\nsorry, cake is sold out\nproblem: we do not sell soup\n'
		);
	});

	it('TryThis: swapped except blocks, cake is caught by the ShopError block', () => {
		const a = '    except OutOfStockError as error:\n        print("sorry,", error)\n';
		const b = '    except ShopError as error:\n        print("problem:", error)';
		expect(examples.shop).toContain(a + b);
		expect(out(examples.shop.replace(a + b, b + '\n' + a.trimEnd()))).toBe(
			'sold tea\nproblem: cake is sold out\nproblem: we do not sell soup\n'
		);
	});

	it('uncaught own exception: traceback shows its name', () => {
		const code = `${examples.shop.split('for name')[0]}sell("cake")`;
		expect(lastLine(code)).toBe('OutOfStockError: cake is sold out');
	});

	it('Predict output', () => {
		expect(out(examples.predict)).toBe('ok tea\nnext\nOutOfStockError cake\nnext\n');
	});

	it('the syntax rules: try needs except or finally, else needs except', () => {
		expect(runSnippet('try:\n    x = 1\nfinally:\n    print("f")')).toBe('f\n');
		expect(() => runSnippet('try:\n    x = 1\n')).toThrow();
		expect(() => runSnippet('try:\n    x = 1\nelse:\n    x = 2\n')).toThrow();
		expect(() => runSnippet('try:\n    x = 1\nfinally:\n    x = 2\nelse:\n    x = 3\n')).toThrow();
	});

	it('mistake: a class without Exception cannot be raised', () => {
		const cls = 'class OutOfStockError:\n    pass\n\n\n';
		expect(lastLine(`${cls}raise OutOfStockError("cake")`)).toBe(
			'TypeError: OutOfStockError() takes no arguments'
		);
		expect(lastLine(`${cls}raise OutOfStockError`)).toBe(
			'TypeError: exceptions must derive from BaseException'
		);
	});

	it('raise ... from: 2.5, then the KeyError in line 10 as the direct cause of the ShopError', () => {
		const r = runProgram(examples.priceOf);
		expect(r.stdout).toBe('2.5\n');
		expect(r.error).toMatchObject({ type: 'ShopError', message: 'no price for cake' });
		const tb = r.error!.traceback;
		expect(tb.match(/Traceback \(most recent call last\):/g)).toHaveLength(2);
		expect(tb).toContain('  File "main.py", line 10, in price_of\n    return prices[item]\n');
		expect(tb).toContain(
			"KeyError: 'cake'\n\nThe above exception was the direct cause of the following exception:\n\n"
		);
		expect(tb.endsWith('ShopError: no price for cake\n')).toBe(true);
	});

	it('without from: During handling...; with from None: only the ShopError', () => {
		const without = runProgram(examples.priceOf.replace(' from error', ''));
		expect(without.error!.traceback).toContain(
			"KeyError: 'cake'\n\nDuring handling of the above exception, another exception occurred:\n\n"
		);
		const hidden = runProgram(examples.priceOf.replace(' from error', ' from None'));
		expect(hidden.error!.traceback).not.toContain('KeyError');
		expect(hidden.error!.traceback.match(/Traceback/g)).toHaveLength(1);
	});

	it('mistake: return in finally swallows the error, with a SyntaxWarning (also for break)', () => {
		const r = runProgram(examples.finallyReturn);
		expect(r.stdout).toBe('saved\n');
		expect(r.error).toBeNull();
		expect(r.stderr).toContain("SyntaxWarning: 'return' in a 'finally' block");
		const loop = runProgram(
			'for i in range(2):\n    try:\n        pass\n    finally:\n        break'
		);
		expect(loop.stderr).toContain("SyntaxWarning: 'break' in a 'finally' block");
	});
});
