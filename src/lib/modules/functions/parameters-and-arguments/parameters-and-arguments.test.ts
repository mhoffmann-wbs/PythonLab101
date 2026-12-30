import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('functions/parameters-and-arguments step-through', () => {
	const steps = traces.traces.trap.steps as TraceStep[];
	const heap = (i: number, id: number) => steps[i]!.heap.find((o) => o.id === id) as HeapObject;
	const ref = (i: number, frame: number, name: string) => {
		const v = steps[i]!.frames[frame]!.vars.find((b) => b.name === name)!.value;
		return 'ref' in v ? v.ref : null;
	};

	it('after def, the function object holds the default list for items', () => {
		const fn = heap(1, 1) as HeapObject & { defaults: { name: string; value: { ref: number } }[] };
		expect(fn.kind).toBe('function');
		expect(fn.defaults.map((d) => d.name)).toEqual(['items']);
		const list = heap(1, fn.defaults[0]!.value.ref) as HeapObject & { items: unknown[] };
		expect(list.kind).toBe('list');
		expect(list.items).toEqual([]);
	});

	it('both calls use the default list: items, first and second are one object', () => {
		const id = (heap(1, 1) as unknown as { defaults: { value: { ref: number } }[] }).defaults[0]!
			.value.ref;
		expect(ref(2, 1, 'items')).toBe(id);
		expect(ref(6, 1, 'items')).toBe(id);
		expect(ref(5, 0, 'first')).toBe(id);
		expect(ref(9, 0, 'first')).toBe(id);
		expect(ref(9, 0, 'second')).toBe(id);
	});

	it("the list holds 'a' after the first call and 'a', 'b' after the second", () => {
		const reprs = (i: number) =>
			(heap(i, 2) as HeapObject & { items: { repr: string }[] }).items.map((x) => x.repr);
		expect(reprs(5)).toEqual(["'a'"]);
		expect(reprs(9)).toEqual(["'a'", "'b'"]);
	});

	it("print(second) prints ['a', 'b']", () => {
		expect(steps.map((s) => s.out).join('')).toBe("['a', 'b']\n");
	});
});

describe.skipIf(!hasVenvPython())('functions/parameters-and-arguments (Python in .venv)', () => {
	it('describe: defaults, positional, keyword', () => {
		expect(runProgram(examples.describe).stdout).toBe(
			'1 cup of tea\n2 kg of flour\n1 litre of milk\n'
		);
	});

	it('Predict: the default list is shared', () => {
		expect(runProgram(examples.predict).stdout).toBe("['x']\n['x', 'y']\n");
	});

	it('fixed: each call makes its own list; a list passed in is used as it is', () => {
		expect(runProgram(examples.fixed).stdout).toBe("['x']\n['y']\n");
		expect(runProgram(examples.fixed + '\nprint(add("z", ["a"]))').stdout).toBe(
			"['x']\n['y']\n['a', 'z']\n"
		);
	});

	it('TryThis: add("b", []) in the second call leaves first alone', () => {
		const [trace] = traceSnippets([
			{ ...specs.trap, code: specs.trap.code.replace('add("b")', 'add("b", [])') }
		]);
		expect(trace!.steps.map((s) => s.out).join('')).toBe("['b']\n");
		const last = trace!.steps.at(-1)!;
		expect(last.heap.map((o) => o.id).length).toBeGreaterThan(2);
	});

	it('docstring: help(area) shows the signature and the docstring; the call is unchanged', () => {
		expect(runProgram(examples.documented).stdout).toBe(
			'Help on function area in module __main__:\n\narea(width, height)\n' +
				'    Return the area of a rectangle.\n\n20\n'
		);
	});

	it('keyword-only: 20 and 23; by position it is a TypeError', () => {
		expect(runProgram(examples.keywordOnly).stdout).toBe('20\n23\n');
		expect(lastLine(examples.keywordOnly + '\nprint(pay(20, 3))')).toBe(
			'TypeError: pay() takes 1 positional argument but 2 were given'
		);
	});

	it('help(sorted) shows the signature with / and *; reverse=True gives [3, 2, 1]', () => {
		const out = runProgram(examples.helpSorted).stdout;
		expect(out).toContain('sorted(iterable, /, *, key=None, reverse=False)\n');
		expect(out.endsWith('[3, 2, 1]\n')).toBe(true);
		expect(lastLine('sorted(iterable=[3, 1, 2])')).toBe(
			'TypeError: sorted expected 1 argument, got 0'
		);
		expect(lastLine('sorted([3, 1, 2], None, True)')).toBe(
			'TypeError: sorted expected 1 argument, got 3'
		);
	});

	it('mistakes: missing, too many, unknown keyword, positional after keyword', () => {
		const d = 'def describe(item, quantity=1, unit="cup"):\n    return item\n\n';
		expect(lastLine(d + 'describe()')).toBe(
			"TypeError: describe() missing 1 required positional argument: 'item'"
		);
		expect(lastLine(d + 'describe("a", 1, "b", "c")')).toBe(
			'TypeError: describe() takes from 1 to 3 positional arguments but 4 were given'
		);
		expect(lastLine(d + 'describe("a", size=3)')).toBe(
			"TypeError: describe() got an unexpected keyword argument 'size'"
		);
		expect(lastLine(d + 'describe(unit="kg", "flour")')).toBe(
			'SyntaxError: positional argument follows keyword argument'
		);
	});
});
