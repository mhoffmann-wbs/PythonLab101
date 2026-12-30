import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('collections/dict-basics step-through', () => {
	const steps = traces.traces.stock.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const entries = (i: number, id: number) =>
		(
			steps[i]!.heap.find((o) => o.id === id) as HeapObject & {
				entries: [{ repr: string }, { repr: string }][];
			}
		).entries.map(([k, v]) => `${k.repr}: ${v.repr}`);
	const dicts = (i: number) => steps[i]!.heap.filter((o) => o.kind === 'dict');

	it('has ten steps', () => {
		expect(steps).toHaveLength(10);
	});

	it('one dictionary with two entries, then a second name for it', () => {
		const id = ref(1, 'stock')!;
		expect(dicts(1)).toHaveLength(1);
		expect(entries(1, id)).toEqual(["'tea': 5", "'cake': 2"]);
		expect(ref(2, 'shop')).toBe(id);
		expect(dicts(2)).toHaveLength(1);
	});

	it('a value is replaced in place, the entry keeps its place', () => {
		const id = ref(2, 'stock')!;
		expect(entries(3, id)).toEqual(["'tea': 5", "'cake': 2"]);
		expect(entries(4, id)).toEqual(["'tea': 4", "'cake': 2"]);
		expect(ref(4, 'stock')).toBe(id);
	});

	it('a new entry is added at the end through shop and seen through stock', () => {
		const id = ref(5, 'stock')!;
		expect(ref(5, 'shop')).toBe(id);
		expect(entries(5, id)).toEqual(["'tea': 4", "'cake': 2", "'scone': 7"]);
		expect(steps[6]!.out).toBe("{'tea': 4, 'cake': 2, 'scone': 7}\n");
	});

	it('del removes the entry for both names', () => {
		const id = ref(7, 'shop')!;
		expect(id).toBe(ref(7, 'stock'));
		expect(entries(7, id)).toEqual(["'tea': 4", "'scone': 7"]);
		expect(steps.map((s) => s.out).join('')).toBe(
			"{'tea': 4, 'cake': 2, 'scone': 7}\nNone 4\n2 True\n"
		);
	});
});

describe.skipIf(!hasVenvPython())('collections/dict-basics (Python in .venv)', () => {
	it('lookup: the output the text states', () => {
		expect(runProgram(examples.lookup).stdout).toBe('2.5\nNone\n0\nTrue False\n2\n');
	});

	it('remove: pop, duplicate key, order', () => {
		expect(runProgram(examples.remove).stdout).toBe("2 {'tea': 5}\n{'red': 3, 'blue': 2}\n2\n");
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe("{'soup': 6, 'salad': 6, 'pasta': 8}\n3\n");
	});

	it('TryThis: with a copy, the scone goes into shop only, so the first print shows no scone', () => {
		const code = specs.stock.code.replace('shop = stock', 'shop = stock.copy()');
		const lines = runProgram(`${code}\nprint(shop)`).stdout.trimEnd().split('\n');
		expect(lines[0]).toBe("{'tea': 4, 'cake': 2}");
		expect(lines.at(-1)).toBe("{'tea': 5, 'cake': 2, 'scone': 7}");
	});

	it('TryThis: printing the deleted key stops with KeyError', () => {
		expect(lastLine(`${specs.stock.code}\nprint(stock["cake"])`)).toBe("KeyError: 'cake'");
	});

	it('mistakes: missing key, in on values, list key, deleting twice', () => {
		expect(lastLine('prices = {"tea": 2.5}\nprices["coffee"]')).toBe("KeyError: 'coffee'");
		expect(runProgram('prices = {"tea": 2.5}\nprint("2.5" in prices, 2.5 in prices)').stdout).toBe(
			'False False\n'
		);
		expect(lastLine('{[1, 2]: "x"}')).toBe(
			"TypeError: cannot use 'list' as a dict key (unhashable type: 'list')"
		);
		expect(runProgram('d = {"a": [1, 2]}\nprint(d)').stdout).toBe("{'a': [1, 2]}\n");
		expect(lastLine('stock = {"cake": 2}\ndel stock["cake"]\ndel stock["cake"]')).toBe(
			"KeyError: 'cake'"
		);
		expect(lastLine('stock = {"cake": 2}\nstock.pop("cake")\nstock.pop("cake")')).toBe(
			"KeyError: 'cake'"
		);
		expect(runProgram('stock = {}\nprint(stock.pop("cake", 0))').stdout).toBe('0\n');
	});

	it('copy builds a new dictionary, = does not', () => {
		expect(
			runProgram('a = {"x": 1}\nb = a\nc = a.copy()\nprint(b is a, c is a, c == a)').stdout
		).toBe('True False True\n');
	});

	it('zip: pairs in the loop, dict() from the same pairs', () => {
		expect(runProgram(examples.zipped).stdout).toBe(
			"soup 6\nsalad 6\npasta 8\n{'soup': 6, 'salad': 6, 'pasta': 8}\n"
		);
	});

	it('TryThis: zip stops at the shorter list; strict=True raises ValueError', () => {
		const longer = examples.zipped.replace('"pasta"]', '"pasta", "cake"]');
		expect(runProgram(longer).stdout).toBe(
			"soup 6\nsalad 6\npasta 8\n{'soup': 6, 'salad': 6, 'pasta': 8}\n"
		);
		expect(
			lastLine(longer.replace('zip(dishes, prices):', 'zip(dishes, prices, strict=True):'))
		).toBe('ValueError: zip() argument 2 is shorter than argument 1');
	});
});
