import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
describe('functional/lambda-and-key step-through', () => {
	const steps = traces.traces.key.steps as unknown as (TraceStep & {
		retval?: { repr: string };
	})[];
	const returns = steps.filter((s) => s.event === 'return');

	it('sorted calls the lambda three times, each in its own <lambda> frame with pair', () => {
		expect(returns).toHaveLength(3);
		for (const s of returns) {
			expect(s.frames.map((f) => f.name)).toEqual(['Global', '<lambda>']);
			expect(s.frames[1]!.vars.map((v) => v.name)).toEqual(['pair']);
		}
	});

	it('the calls return 3, 1, 2 and the frame is gone after each return', () => {
		expect(returns.map((s) => s.retval!.repr)).toEqual(['3', '1', '2']);
		const idx = steps.indexOf(returns[0]!);
		expect(steps[idx + 1]!.frames.map((f) => f.name)).toContain('<lambda>');
		expect(steps.at(-2)!.frames.map((f) => f.name)).toEqual(['Global']);
	});

	it('the output is the pairs by count', () => {
		expect(steps.map((s) => s.out).join('')).toBe("[('fig', 1), ('kiwi', 2), ('pear', 3)]\n");
	});
});

describe.skipIf(!hasVenvPython())('functional/lambda-and-key (Python in .venv)', () => {
	const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

	it('passing: default, len, str.lower', () => {
		expect(runProgram(examples.passing).stdout).toBe(
			"['Fig', 'apple', 'kiwi', 'pear']\n['Fig', 'pear', 'kiwi', 'apple']\n['apple', 'Fig', 'kiwi', 'pear']\n"
		);
	});

	it('brackets: key=len() is a TypeError (3.14 message)', () => {
		expect(lastLine(examples.brackets)).toBe(
			'TypeError: len() takes exactly one argument (0 given)'
		);
	});

	it('pairs: by count, then reversed', () => {
		expect(runProgram(examples.pairs).stdout).toBe(
			"[('fig', 1), ('kiwi', 2), ('pear', 3)]\n[('pear', 3), ('kiwi', 2), ('fig', 1)]\n"
		);
	});

	it('dicts: ranking, max, min (first of equals), two-part key', () => {
		expect(runProgram(examples.dicts).stdout).toBe(
			"[('Ben', 30), ('Cy', 21), ('Ana', 12)]\nFinn\nEli\n['Eli', 'Dana', 'Finn', 'Gia']\n"
		);
	});

	it('Predict', () => {
		expect(runProgram(examples.predict).stdout).toBe("['Bo', 'Cy', 'Ada']\nCy\n");
	});

	it('TryThis: def second gives the same result; both are function objects', () => {
		const code =
			'def second(pair):\n    return pair[1]\n\n\npairs = [("pear", 3), ("fig", 1), ("kiwi", 2)]\n' +
			'print(sorted(pairs, key=second))\nprint(type(second), type(lambda pair: pair[1]))';
		expect(runProgram(code).stdout).toBe(
			"[('fig', 1), ('kiwi', 2), ('pear', 3)]\n<class 'function'> <class 'function'>\n"
		);
	});

	it('mistake: return inside a lambda is a SyntaxError', () => {
		expect(lastLine('f = sorted([1], key=lambda pair: return pair)')).toMatch(/^SyntaxError/);
	});
});
