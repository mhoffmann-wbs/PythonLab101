import { describe, expect, it } from 'vitest';
import { hasVenvPython, runFailing, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const out = (code: string) => runProgram(code).stdout;

describe('functional/comprehensions-deep step-through', () => {
	const steps = traces.traces.sale.steps as TraceStep[];
	const names = (i: number) => steps[i]!.frames[0]!.vars.map((b) => b.name);

	it('line 2 takes four steps, sale does not exist until the fifth, then a second dict', () => {
		expect(steps.slice(1, 5).map((s) => s.line)).toEqual([2, 2, 2, 2]);
		for (let i = 1; i <= 4; i++) expect(names(i)).toEqual(['prices']);
		expect(steps[5]!.line).toBe(3);
		expect(names(5)).toEqual(['prices', 'sale']);
		expect(steps[5]!.heap.filter((o) => o.type === 'dict')).toHaveLength(2);
	});

	it('prices still points to the first dict; the output is the new dict', () => {
		const ref = (i: number, n: string) =>
			steps[i]!.frames[0]!.vars.find((b) => b.name === n)!.value as { ref: number };
		expect(ref(5, 'prices').ref).toBe(ref(0 + 1, 'prices').ref);
		expect(ref(5, 'sale').ref).not.toBe(ref(5, 'prices').ref);
		expect(steps.map((s) => s.out).join('')).toBe("{'tea': 3, 'coffee': 5, 'cake': 4}\n");
	});
});

describe.skipIf(!hasVenvPython())('functional/comprehensions-deep (Python in .venv)', () => {
	it('sale: new dict, prices unchanged', () => {
		expect(out(examples.sale)).toBe(
			"{'tea': 3, 'coffee': 5, 'cake': 4}\n{'tea': 4, 'coffee': 6, 'cake': 5}\n"
		);
	});

	it('lengths', () => {
		expect(out(examples.lengths)).toBe("{'Ada': 3, 'Grace': 5, 'Linus': 5}\n");
	});

	it('later value wins for a repeated key', () => {
		expect(out('print({k: v for k, v in [("a", 1), ("a", 2)]})')).toBe("{'a': 2}\n");
	});

	it('letters: set comprehensions; {} is a dict', () => {
		expect(out(examples.letters)).toBe(
			"['apple', 'avocado', 'banana']\n['a', 'b']\n<class 'dict'> <class 'set'>\n"
		);
	});

	it('labels: a value per item vs a filter', () => {
		expect(out(examples.labels)).toBe("['odd', 'even', 'odd', 'even', 'odd']\n[2, 4]\n");
	});

	it('Predict: same numbers, different place', () => {
		expect(out(examples.predictLabels)).toBe('[0, 80, 50]\n[80, 50]\n');
	});

	it('flatten: loop and comprehension agree', () => {
		expect(out(examples.flatten)).toBe('[1, 2, 3, 4, 5, 6]\n[1, 2, 3, 4, 5, 6]\n');
	});

	it('inside: the loop variable is gone (NameError)', () => {
		const r = runProgram(examples.inside);
		expect(r.stdout).toBe('[2, 4, 6]\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			"NameError: name 'n' is not defined"
		);
	});

	it('genexp prints 55', () => {
		expect(out(examples.genexp)).toBe('55\n');
	});

	it('TryThis tasks', () => {
		expect(out(examples.sale.replace('price - 1', 'price * 2'))).toContain(
			"{'tea': 8, 'coffee': 12, 'cake': 10}"
		);
		expect(
			out(
				'prices = {"tea": 4, "coffee": 6, "cake": 5}\nprint({n: p - 1 for n, p in prices.items() if p > 4})'
			)
		).toBe("{'coffee': 5, 'cake': 4}\n");
		expect(
			out(
				examples.letters.replace(
					'sorted({word.lower() for word in words})',
					'len({word.lower() for word in words})'
				)
			)
		).toMatch(/^3\n/);
	});

	it('mistake: a filter in front is a syntax error with a 3.14 message', () => {
		expect(runFailing('nums = [1, 2]\nprint([n if n % 2 == 0 for n in nums])').stderr).toContain(
			"SyntaxError: expected 'else' after 'if' expression"
		);
	});
});
