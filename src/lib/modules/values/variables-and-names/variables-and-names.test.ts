import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const names = (step: TraceStep) =>
	Object.fromEntries(
		step.frames[0]!.vars.map((b) => {
			if (!('ref' in b.value)) throw new Error(`${b.name} is drawn inline`);
			const ref = b.value.ref;
			const o = step.heap.find((x) => x.id === ref) as HeapObject & { repr: string };
			return [b.name, { id: o.id, repr: o.repr }];
		})
	);

describe('values/variables-and-names step-through', () => {
	const steps = traces.traces.total.steps as TraceStep[];

	it('total points to a new object 6; price = 4 moves price to a new object; 3 disappears', () => {
		const afterTotal = names(steps[3]!);
		expect(afterTotal).toMatchObject({
			price: { repr: '3' },
			count: { repr: '2' },
			total: { repr: '6' }
		});
		const afterRebind = names(steps[4]!);
		expect(afterRebind.price.repr).toBe('4');
		expect(afterRebind.price.id).not.toBe(afterTotal.price.id);
		expect(afterRebind.total).toEqual(afterTotal.total);
		expect(steps[4]!.heap.map((o) => (o as { repr: string }).repr)).not.toContain('3');
	});

	it('print(total) prints 6', () => {
		expect(steps.map((s) => s.out).join('')).toBe('6\n');
	});
});

describe('values/variables-and-names swap step-through', () => {
	const steps = traces.traces.swap.steps as TraceStep[];
	const line = (n: number) => steps.find((s) => s.event === 'line' && s.line === n)!;

	it('line 3 trades the arrows: the same two objects, no new one', () => {
		const before = names(line(3));
		const after = names(line(4));
		expect(before).toMatchObject({ left: { repr: "'tea'" }, right: { repr: "'coffee'" } });
		expect(after.left).toEqual(before.right);
		expect(after.right).toEqual(before.left);
		expect(
			line(4)
				.heap.map((o) => o.id)
				.sort()
		).toEqual(
			line(3)
				.heap.map((o) => o.id)
				.sort()
		);
	});

	it('prints coffee tea', () => {
		expect(steps.map((s) => s.out).join('')).toBe('coffee tea\n');
	});
});

describe.skipIf(!hasVenvPython())('values/variables-and-names (Python in .venv)', () => {
	it('Predict: a is rebound, b keeps 10', () => {
		expect(runProgram(examples.predict).stdout).toBe('15 10\n');
	});

	it('weather: 21 degrees, then 24', () => {
		expect(runProgram(examples.weather).stdout).toBe(
			'Lisbon is 21 degrees\nLisbon is now 24 degrees\n'
		);
	});

	it('TryThis: temperature = 30 before the last print prints 30', () => {
		const code = examples.weather.replace(
			'print(city, "is now"',
			'temperature = 30\nprint(city, "is now"'
		);
		expect(runProgram(code).stdout).toBe('Lisbon is 21 degrees\nLisbon is now 30 degrees\n');
	});

	it('TryThis: with count = 5 instead of price = 4, total stays 6', () => {
		const [trace] = traceSnippets([
			{ ...specs.total, code: specs.total.code.replace('price = 4', 'count = 5') }
		]);
		expect(trace!.steps.map((s) => s.out).join('')).toBe('6\n');
	});

	it.each([
		['2nd_price = 5', 'SyntaxError: invalid decimal literal'],
		['my price = 3', 'SyntaxError: invalid syntax'],
		['class = 3', 'SyntaxError: invalid syntax'],
		['price_2 = 5', null]
	])('names: %s', (code, error) => {
		const r = runProgram(code);
		if (error === null) expect(r.error).toBeNull();
		else expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(error);
	});

	it('multiple assignment: 4 * 3 is 12; the two-line swap gives coffee coffee', () => {
		expect(runProgram(examples.pair).stdout).toBe('12\n');
		expect(runProgram(examples.swapWrong).stdout).toBe('coffee coffee\n');
		expect(runProgram(specs.swap.code).stdout).toBe('coffee tea\n');
	});

	it('mistake: more values than names', () => {
		expect(
			runProgram('width, height = 4, 3, 2').error!.traceback.trimEnd().split('\n').at(-1)
		).toBe('ValueError: too many values to unpack (expected 2, got 3)');
	});

	it('mistakes: a name before its assignment, a typo, a wrong capital', () => {
		const last = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
		expect(last('print(count)\ncount = 1')).toMatch(/^NameError: name 'count' is not defined\b/);
		expect(last(examples.typo)).toBe(
			"NameError: name 'prise' is not defined. Did you mean: 'price'?"
		);
		expect(last('price = 3\nprint(Price)')).toBe(
			"NameError: name 'Price' is not defined. Did you mean: 'price'?"
		);
	});
});
