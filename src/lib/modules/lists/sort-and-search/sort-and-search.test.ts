import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('lists/sort-and-search step-through', () => {
	const steps = traces.traces.order.steps as TraceStep[];
	const heap = (i: number, id: number) => steps[i]!.heap.find((o) => o.id === id) as HeapObject;
	const items = (i: number, id: number) =>
		(heap(i, id) as HeapObject & { items: { repr: string }[] }).items.map((x) => x.repr);
	const var_ = (i: number, name: string) =>
		steps[i]!.frames[0]!.vars.find((b) => b.name === name)!.value;
	const ref = (i: number, name: string) => {
		const v = var_(i, name);
		return 'ref' in v ? v.ref : null;
	};

	it('sorted() makes a second list; times is untouched', () => {
		expect(ref(2, 'times')).toBe(1);
		expect(ref(2, 'ranked')).toBe(2);
		expect(items(2, 1)).toEqual(['12.8', '11.9', '13.4']);
		expect(items(2, 2)).toEqual(['11.9', '12.8', '13.4']);
	});

	it('same is a second name for the first list', () => {
		expect(ref(5, 'same')).toBe(ref(5, 'times'));
		expect(steps[5]!.heap.filter((o) => o.kind === 'list')).toHaveLength(2);
	});

	it('sort() changes the first list in place; ranked stays; result is None', () => {
		expect(items(6, 1)).toEqual(['11.9', '12.8', '13.4']);
		expect(ref(6, 'times')).toBe(1);
		expect(ref(6, 'same')).toBe(1);
		expect(ref(6, 'ranked')).toBe(2);
		expect(steps[6]!.heap.filter((o) => o.kind === 'list')).toHaveLength(2);
		expect(var_(6, 'result')).toMatchObject({ repr: 'None' });
	});

	it('the output', () => {
		expect(steps.map((s) => s.out).join('')).toBe(
			'[12.8, 11.9, 13.4]\n[11.9, 12.8, 13.4]\n[11.9, 12.8, 13.4]\n11.9\nNone\n'
		);
		expect(steps.length).toBe(10);
	});
});

describe.skipIf(!hasVenvPython())('lists/sort-and-search (Python in .venv)', () => {
	it('order: sorted() leaves the list, sort() changes it', () => {
		expect(runProgram(examples.order).stdout).toBe(
			'[11.9, 12.1, 12.8, 13.4]\n[12.8, 11.9, 13.4, 12.1]\n[11.9, 12.1, 12.8, 13.4]\n[13.4, 12.8, 12.1, 11.9]\n'
		);
	});

	it('Predict: the result of sort() is None', () => {
		expect(runProgram(examples.predict).stdout).toBe('None\n');
	});

	it('extremes: min, max, len and the average', () => {
		expect(runProgram(examples.extremes).stdout).toBe('11.9\n13.4\n4\n12.55\n');
	});

	it('words: alphabetical, key=len, reversed; capitals first; reverse() returns None', () => {
		expect(runProgram(examples.words).stdout).toBe(
			"['apple', 'fig', 'kiwi', 'pear']\n['fig', 'pear', 'kiwi', 'apple']\n['kiwi', 'apple', 'pear', 'fig']\n"
		);
		expect(runSnippet('print(sorted(["Zoe", "amy", "Ben"]))')).toBe("['Ben', 'Zoe', 'amy']\n");
		expect(runSnippet('t = [1, 2]\nprint(t.reverse())\nprint(t)')).toBe('None\n[2, 1]\n');
	});

	it('search: in, index, count', () => {
		expect(runProgram(examples.search).stdout).toBe('True\nFalse\n0\n2\n');
	});

	it('find: linear search loop finds the position; -1 if missing', () => {
		expect(runProgram(examples.find).stdout).toBe('2\n');
		expect(runProgram(examples.find.replace('target = 13.4', 'target = 9.9')).stdout).toBe('-1\n');
	});

	it('TryThis: reverse(), key=len with reverse=True, target = 11.9 and 9.9', () => {
		expect(runProgram('times = [12.8, 11.9]\ntimes.reverse()\nprint(times)').stdout).toBe(
			'[11.9, 12.8]\n'
		);
		expect(
			runProgram(examples.words.replace('key=len', 'key=len, reverse=True')).stdout.split('\n')[1]
		).toBe("['apple', 'pear', 'kiwi', 'fig']");
		expect(runProgram(examples.find.replace('target = 13.4', 'target = 11.9')).stdout).toBe('1\n');
	});

	it('mistakes: sort() assigned, index() missing, mixed types', () => {
		expect(lastLine(examples.noneIndex)).toBe("TypeError: 'NoneType' object is not subscriptable");
		expect(lastLine(examples.missing)).toBe('ValueError: list.index(x): x not in list');
		expect(lastLine(examples.mixed)).toBe(
			"TypeError: '<' not supported between instances of 'str' and 'int'"
		);
	});

	it('sorted() unused changes nothing; times = sorted(times) works', () => {
		expect(runSnippet('t = [3, 1]\nsorted(t)\nprint(t)\nt = sorted(t)\nprint(t)')).toBe(
			'[3, 1]\n[1, 3]\n'
		);
	});
});
