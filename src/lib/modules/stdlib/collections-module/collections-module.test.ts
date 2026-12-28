import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
const out = (code: string) => runProgram(code).stdout;

describe('stdlib/collections-module step-through', () => {
	const steps = traces.traces.words.steps as TraceStep[];
	const heap = (i: number) => steps[i]!.heap;
	const entries = (o: HeapObject) =>
		(o as HeapObject & { entries: [{ repr: string }, { repr: string }][] }).entries.map(
			([k, v]) => `${k.repr}: ${v.repr}`
		);

	it('has fifteen steps', () => {
		expect(steps).toHaveLength(15);
	});

	it('Counter is drawn as a class based on dict', () => {
		const cls = heap(1).find((o) => o.kind === 'class');
		expect(cls).toMatchObject({ name: 'Counter', bases: ['dict'] });
	});

	it('the loop fills counts one entry at a time', () => {
		const counts = (i: number) => entries(heap(i).find((o) => o.kind === 'dict')!);
		expect(counts(4)).toEqual([]);
		expect(counts(5)).toEqual(["'tea': 1"]);
		expect(counts(7)).toEqual(["'tea': 1", "'cake': 1"]);
		expect(counts(9)).toEqual(["'tea': 2", "'cake': 1"]);
		expect(steps[11]!.out).toBe("{'tea': 2, 'cake': 1}\n");
	});

	it('tally is a second object of type Counter with the same entries', () => {
		const dicts = heap(13).filter((o) => o.kind === 'dict');
		expect(dicts).toHaveLength(2);
		expect(dicts[0]!.type).toBe('dict');
		expect(dicts[1]!.type).toBe('Counter');
		expect(entries(dicts[1]!)).toEqual(["'tea': 2", "'cake': 1"]);
		expect(steps[13]!.out).toBe("Counter({'tea': 2, 'cake': 1})\n");
	});

	it('looking up milk gives 0 and adds nothing', () => {
		expect(steps[14]!.out).toBe('0\n');
		expect(heap(14).filter((o) => o.kind === 'dict')[1]!.type).toBe('Counter');
		expect(entries(heap(14).filter((o) => o.kind === 'dict')[1]!)).toHaveLength(2);
	});
});

describe.skipIf(!hasVenvPython())('stdlib/collections-module (Python in .venv)', () => {
	it('count: dict loop versus Counter', () => {
		expect(out(examples.count)).toBe(
			"{'the': 3, 'cat': 1, 'and': 2, 'dog': 1, 'bird': 1}\n" +
				"Counter({'the': 3, 'and': 2, 'cat': 1, 'dog': 1, 'bird': 1})\n" +
				"[('the', 3), ('and', 2)]\n0\n" +
				"Counter({'the': 3, 'and': 2, 'cat': 1, 'dog': 1, 'bird': 1})\n"
		);
	});

	it('more: letters, ties keep first-seen order, adding', () => {
		expect(out(examples.more)).toBe(
			"Counter({'a': 3, 'n': 2, 'b': 1})\n" +
				"[('a', 2), ('b', 2), ('c', 1)]\n" +
				"Counter({'b': 2, 'a': 1, 'c': 1})\n"
		);
		expect(
			out('from collections import Counter\nprint(Counter(["b", "a", "b", "a"]).most_common())')
		).toBe("[('b', 2), ('a', 2)]\n");
		expect(
			out(
				'from collections import Counter\nprint(Counter(["a", "b", "b", "a", "c"]).most_common(1))'
			)
		).toBe("[('a', 2)]\n");
		expect(lastLine('d = {}\nd["fish"]')).toBe("KeyError: 'fish'");
	});

	it('group: defaultdict, reading creates the key', () => {
		expect(out(examples.group)).toBe(
			"defaultdict(<class 'list'>, {'A': ['Ana', 'Alex'], 'B': ['Ben', 'Bea'], 'C': ['Cleo']})\n[]\n4\n"
		);
		expect(
			out(
				'from collections import defaultdict\ng = defaultdict(list)\ng["A"].append(1)\nprint("Z" in g, len(g))'
			)
		).toBe('False 1\n');
		const plain = 'groups = {}\ngroups["A"].append("Ana")';
		expect(lastLine(plain)).toBe("KeyError: 'A'");
	});

	it('record: namedtuple', () => {
		expect(out(examples.record)).toBe('Point(x=2, y=3)\n2 3\n5\n2 True\n');
	});

	it('Predict output', () => {
		expect(out(examples.predict)).toBe("[('red', 3)]\n1 0\n");
	});

	it('TryThis: most_common(1), assigning a field, adding Zoe', () => {
		const one = examples.count.replace('most_common(2)', 'most_common(1)');
		expect(out(one).split('\n')[2]).toBe("[('the', 3)]");
		expect(lastLine(`${examples.record}\np.x = 5`)).toBe("AttributeError: can't set attribute");
		const zoe = examples.group.replace('"Cleo"]', '"Cleo", "Zoe"]');
		expect(out(zoe).split('\n')[0]).toBe(
			"defaultdict(<class 'list'>, {'A': ['Ana', 'Alex'], 'B': ['Ben', 'Bea'], 'C': ['Cleo'], 'Z': ['Zoe']})"
		);
	});

	it('mistakes', () => {
		expect(lastLine('Counter(["a"])')).toBe("NameError: name 'Counter' is not defined");
		expect(lastLine('from collections import defaultdict\ndefaultdict(list())')).toBe(
			'TypeError: first argument must be callable or None'
		);
		const point = 'from collections import namedtuple\nPoint = namedtuple("Point", ["x", "y"])\n';
		expect(lastLine(`${point}Point(1)`)).toBe(
			"TypeError: Point.__new__() missing 1 required positional argument: 'y'"
		);
		expect(lastLine(`${point}p = Point(1, 2)\np.z`)).toBe(
			"AttributeError: 'Point' object has no attribute 'z'"
		);
		expect(out(`${point}p = Point(1, 2)\np = Point(5, p.y)\nprint(p)`)).toBe('Point(x=5, y=2)\n');
		expect(out('from collections import Counter\nc = Counter("ab")\nprint(c["zz"], len(c))')).toBe(
			'0 2\n'
		);
	});
});
