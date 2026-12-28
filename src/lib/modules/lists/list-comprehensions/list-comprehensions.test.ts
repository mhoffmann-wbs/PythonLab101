import { describe, expect, it } from 'vitest';
import { hasVenvPython, runFailing, runProgram, runSnippet } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-throughs, the Python panels, the Predict
// and the TryThis tasks.
const globals = (s: TraceStep) => s.frames[0]!.vars;
const heap = (s: TraceStep, id: number) => s.heap.find((o) => o.id === id) as HeapObject;
const reprs = (s: TraceStep, id: number) =>
	(heap(s, id) as HeapObject & { items: { repr: string }[] }).items.map((x) => x.repr);
const price = (s: TraceStep) => {
	const v = globals(s).find((b) => b.name === 'price')?.value;
	return v && 'repr' in v ? v.repr : undefined;
};

describe('lists/list-comprehensions loop step-through', () => {
	const steps = traces.traces.loop.steps as TraceStep[];
	const lineSteps = (line: number) => steps.filter((s) => s.event === 'line' && s.line === line);

	it('cheap = [] makes an empty list; it grows only after 5 and after 8', () => {
		expect(reprs(steps[2]!, 2)).toEqual([]);
		// The list as it is when each `if` has run: [] after 20, [5] after 5, [5] after 12, [5, 8] after 8.
		expect(steps.slice(2, 14).map((s) => reprs(s, 2).length)).toEqual([
			0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2
		]);
		expect(lineSteps(5).map(price)).toEqual(['5', '8']);
	});

	it('price follows the items and is still 8 after the loop', () => {
		expect(lineSteps(4).map(price)).toEqual(['20', '5', '12', '8']);
		expect(price(steps.at(-1)!)).toBe('8');
	});

	it('the rounds with 20 and 12 skip the append: line 4 is followed by line 3', () => {
		const lines = steps.map((s) => s.line);
		expect(lines.slice(3, 5)).toEqual([4, 3]);
		expect(lines.slice(8, 10)).toEqual([4, 3]);
	});

	it('prints [5, 8]', () => {
		expect(steps.map((s) => s.out).join('')).toBe('[5, 8]\n');
	});
});

describe('lists/list-comprehensions comprehension step-through', () => {
	const steps = traces.traces.comprehension.steps as TraceStep[];

	it('stays on line 2 for five steps without cheap, then cheap points to [5, 8]', () => {
		expect(steps.slice(1, 6).map((s) => s.line)).toEqual([2, 2, 2, 2, 2]);
		for (const s of steps.slice(0, 6)) {
			expect(globals(s).some((b) => b.name === 'cheap')).toBe(false);
		}
		expect(steps[6]!.line).toBe(3);
		const ref = globals(steps[6]!).find((b) => b.name === 'cheap')!.value as { ref: number };
		expect(reprs(steps[6]!, ref.ref)).toEqual(['5', '8']);
	});

	it('the tracer never shows price, and no list is visible while it is built', () => {
		for (const s of steps) {
			expect(globals(s).some((b) => b.name === 'price')).toBe(false);
		}
		for (const s of steps.slice(0, 6)) expect(s.heap.length).toBeLessThanOrEqual(1);
	});

	it('prints [5, 8]', () => {
		expect(steps.map((s) => s.out).join('')).toBe('[5, 8]\n');
	});
});

describe.skipIf(!hasVenvPython())('lists/list-comprehensions (Python in .venv)', () => {
	it('loop and comprehension give the same prices with tax', () => {
		expect(runProgram(examples.loop).stdout).toBe('[30.0, 7.5, 18.0, 12.0]\n');
		expect(runProgram(examples.comprehension).stdout).toBe('[30.0, 7.5, 18.0, 12.0]\n');
	});

	it('prices is not changed by the comprehension', () => {
		expect(runProgram(examples.comprehension + '\nprint(prices)').stdout).toBe(
			'[30.0, 7.5, 18.0, 12.0]\n[20, 5, 12, 8]\n'
		);
	});

	it('loop and comprehension with a filter both print [5, 8]', () => {
		expect(runProgram(examples.loopFiltered).stdout).toBe('[5, 8]\n');
		expect(runProgram(examples.filtered).stdout).toBe('[5, 8]\n');
		expect(runProgram(examples.predict).stdout).toBe('[40, 24]\n');
	});

	it('TryThis: >= 10 gives [20, 12]; price * 2 gives [40, 10, 24, 16]', () => {
		expect(runProgram(examples.filtered.replace('price < 10', 'price >= 10')).stdout).toBe(
			'[20, 12]\n'
		);
		expect(runProgram(examples.comprehension.replace('price * 1.5', 'price * 2')).stdout).toBe(
			'[40, 10, 24, 16]\n'
		);
	});

	it('the printing loop prints four lines', () => {
		expect(runProgram(examples.printing).stdout).toBe('Price: 20\nPrice: 5\nPrice: 12\nPrice: 8\n');
	});

	it('mistake: a comprehension for print builds [None, None, None, None]', () => {
		const code = 'prices = [20, 5, 12, 8]\nresult = [print(p) for p in prices]\nprint(result)';
		expect(runProgram(code).stdout).toBe('20\n5\n12\n8\n[None, None, None, None]\n');
	});

	it('mistake: price does not exist after a comprehension, but does after a loop', () => {
		const code = examples.filtered + '\nprint(price)';
		const last = runFailing(code).stderr.trimEnd().split('\n').at(-1);
		expect(last).toBe("NameError: name 'price' is not defined. Did you mean: 'prices'?");
		expect(runSnippet(examples.loopFiltered + '\nprint(price)')).toBe('[5, 8]\n8\n');
	});
});
