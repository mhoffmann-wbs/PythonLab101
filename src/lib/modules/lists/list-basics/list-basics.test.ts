import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet, traceSnippets } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('lists/list-basics step-through', () => {
	const steps = traces.traces.slice.steps as TraceStep[];
	const heap = (i: number) => steps[i]!.heap as HeapObject[];
	const reprs = (o: HeapObject) =>
		(o as HeapObject & { items: { repr: string }[] }).items.map((x) => x.repr);
	const value = (i: number, name: string) =>
		steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
	const last = steps.length - 1;

	it('shopping points to one list object holding the four items', () => {
		expect(heap(1)).toHaveLength(1);
		expect(heap(1)[0]!.kind).toBe('list');
		expect(reprs(heap(1)[0]!)).toEqual(["'milk'", "'eggs'", "'bread'", "'tea'"]);
		expect(value(1, 'shopping')).toEqual({ ref: heap(1)[0]!.id });
	});

	it("first is 'milk' and last is 'tea', both inline", () => {
		expect(value(last, 'first')).toMatchObject({ repr: "'milk'" });
		expect(value(last, 'last')).toMatchObject({ repr: "'tea'" });
	});

	it('the slice is a second, new list object; the original is unchanged', () => {
		const objs = heap(last);
		expect(objs).toHaveLength(2);
		const [original, slice] = objs as [HeapObject, HeapObject];
		expect(reprs(original)).toEqual(["'milk'", "'eggs'", "'bread'", "'tea'"]);
		expect(reprs(slice)).toEqual(["'eggs'", "'bread'"]);
		expect(original.id).not.toBe(slice.id);
		expect(value(last, 'shopping')).toEqual({ ref: original.id });
		expect(value(last, 'middle')).toEqual({ ref: slice.id });
	});

	it('count is 4 and the output is the three prints', () => {
		expect(value(last, 'count')).toMatchObject({ repr: '4' });
		expect(steps.map((s) => s.out).join('')).toBe("milk tea\n['eggs', 'bread']\n4\n");
	});
});

describe.skipIf(!hasVenvPython())('lists/list-basics (Python in .venv)', () => {
	it('shopping panel: the output line by line', () => {
		expect(runProgram(examples.shopping).stdout).toBe(
			[
				'4',
				'milk tea',
				"['eggs', 'bread']",
				"['milk', 'bread']",
				'True',
				'True',
				"['milk', 'eggs', 'bread', 'tea', 'jam']",
				"['ho', 'ho', 'ho']",
				'Buy milk',
				'Buy eggs',
				'Buy bread',
				'Buy tea',
				''
			].join('\n')
		);
	});

	it('Predict: a slice and a negative index', () => {
		expect(runProgram(examples.predict).stdout).toBe("['b', 'c', 'd']\nd\n");
	});

	it('intro: mixed list, empty list, len, -2, texts index like lists', () => {
		expect(runSnippet('print(["a", 3, True], [], len([]))')).toBe("['a', 3, True] [] 0\n");
		expect(runSnippet('s = ["milk", "eggs", "bread", "tea"]\nprint(s[-2])')).toBe('bread\n');
		expect(runSnippet('print("milk"[0])')).toBe('m\n');
	});

	it('index numbers: milk 0, eggs 1, bread 2, tea 3', () => {
		expect(runSnippet('s = ["milk", "eggs", "bread", "tea"]\nprint(s[0], s[1], s[2], s[3])')).toBe(
			'milk eggs bread tea\n'
		);
	});

	it('TryThis: slices with a missing start or stop, a negative step, the loop over a slice', () => {
		const s = 's = ["milk", "eggs", "bread", "tea"]\n';
		expect(runSnippet(s + 'print(s[1:])\nprint(s[:2])\nprint(s[-2:])')).toBe(
			"['eggs', 'bread', 'tea']\n['milk', 'eggs']\n['bread', 'tea']\n"
		);
		expect(runSnippet(s + 'print(s[::-1])')).toBe("['tea', 'bread', 'eggs', 'milk']\n");
		expect(runSnippet(s + 'for item in s[1:3]:\n    print(item)')).toBe('eggs\nbread\n');
	});

	it('mistakes: IndexError panel, last index, slice that reaches too far, list + text', () => {
		expect(lastLine(examples.outOfRange)).toBe('IndexError: list index out of range');
		const s = 's = ["milk", "eggs", "bread", "tea"]\n';
		expect(runSnippet(s + 'print(len(s) - 1, s[len(s) - 1] == s[-1])')).toBe('3 True\n');
		expect(runSnippet(s + 'print(len(s[1:3]))')).toBe('2\n');
		expect(runSnippet(s + 'print(s[1:99])')).toBe("['eggs', 'bread', 'tea']\n");
		expect(lastLine(s + 'print(s + "jam")')).toBe(
			'TypeError: can only concatenate list (not "str") to list'
		);
		expect(runSnippet(s + 'print(s + ["jam"])')).toBe("['milk', 'eggs', 'bread', 'tea', 'jam']\n");
	});

	it('enumerate: numbered from 1, or from 0 without start', () => {
		expect(runProgram(examples.numbered).stdout).toBe('1 milk\n2 eggs\n3 bread\n4 tea\n');
		expect(runProgram(examples.numbered.replace(', start=1', '')).stdout).toBe(
			'0 milk\n1 eggs\n2 bread\n3 tea\n'
		);
	});

	it('split and join: words, length, glued text, an empty piece between two commas', () => {
		expect(runProgram(examples.words).stdout).toBe(
			"['milk', 'eggs', 'bread', 'tea']\n4\nmilk, eggs, bread, tea\n['milk', 'eggs', '', 'tea']\n"
		);
		const w = 'words = ["milk", "eggs", "bread", "tea"]\n';
		expect(runSnippet(w + 'print(" - ".join(words))\nprint("".join(words))')).toBe(
			'milk - eggs - bread - tea\nmilkeggsbreadtea\n'
		);
	});

	it('mistakes: join on the list, join with numbers', () => {
		expect(lastLine('words = ["milk", "eggs"]\nprint(words.join(", "))')).toBe(
			"AttributeError: 'list' object has no attribute 'join'"
		);
		expect(lastLine('print(", ".join([1, 2, 3]))')).toBe(
			'TypeError: sequence item 0: expected str instance, int found'
		);
	});

	it('the step-through trace matches a fresh CPython trace', () => {
		const [trace] = traceSnippets([specs.slice]);
		expect(trace!.steps.length).toBe(traces.traces.slice.steps.length);
		expect(trace!.steps.map((s) => s.out).join('')).toBe("milk tea\n['eggs', 'bread']\n4\n");
	});
});
