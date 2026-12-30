import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('collections/nested-data step-through', () => {
	const steps = traces.traces.records.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const obj = (i: number, id: number) => steps[i]!.heap.find((o) => o.id === id)!;
	const dictEntries = (i: number, id: number) =>
		(obj(i, id) as HeapObject & { entries: [{ repr: string }, { repr: string }][] }).entries.map(
			([k, v]) => [k.repr, v.repr]
		);

	it('has the length the text implies', () => {
		expect(steps.length).toBeGreaterThanOrEqual(10);
		expect(steps.length).toBeLessThanOrEqual(25);
	});

	it('one list pointing to two separate dicts', () => {
		const books = ref(3, 'books')!;
		const list = obj(3, books) as HeapObject & { items: { ref: number }[] };
		expect(list.kind).toBe('list');
		expect(list.items).toHaveLength(2);
		const [a, b] = list.items.map((x) => x.ref);
		expect(a).not.toBe(b);
		expect(steps[3]!.heap.filter((o) => o.kind === 'dict')).toHaveLength(2);
		expect(obj(3, a!).kind).toBe('dict');
		expect(obj(3, b!).kind).toBe('dict');
	});

	it('record is the same dict as the first slot (no new dict)', () => {
		const list = obj(5, ref(5, 'books')!) as HeapObject & { items: { ref: number }[] };
		expect(ref(5, 'record')).toBe(list.items[0]!.ref);
		expect(steps[5]!.heap.filter((o) => o.kind === 'dict')).toHaveLength(2);
	});

	it('record["rating"] = 5 changes the dict inside the list', () => {
		const id = ref(6, 'record')!;
		expect(dictEntries(5, id)).toEqual([
			["'title'", "'Dune'"],
			["'rating'", '4']
		]);
		expect(dictEntries(6, id)).toEqual([
			["'title'", "'Dune'"],
			["'rating'", '5']
		]);
	});

	it('the loop visits the first, then the second dict, and the total is 8', () => {
		expect(ref(9, 'book')).toBe(ref(9, 'record'));
		expect(ref(11, 'book')).not.toBe(ref(9, 'book'));
		expect(steps.map((s) => s.out).join('')).toBe('Emma\n5\n8\n');
	});
});

describe('collections/nested-data grouping step-through', () => {
	const steps = traces.traces.grouping.steps as TraceStep[];
	const g = (s: TraceStep, name: string) => s.frames[0]!.vars.find((v) => v.name === name)?.value;
	const lists = (s: TraceStep) => {
		const people = g(s, 'people');
		const peopleId = people && 'ref' in people ? people.ref : -1;
		return s.heap.filter((o) => o.kind === 'list' && o.id !== peopleId) as unknown as {
			id: number;
			items: { repr: string }[];
		}[];
	};

	it('a new list for Oslo, a second for Rome; the second Oslo skips the [] line', () => {
		const lines = steps.filter((s) => s.event === 'line').map((s) => s.line);
		expect(lines.slice(4)).toEqual([6, 7, 8, 9, 10, 11, 7, 8, 9, 10, 11, 7, 8, 9, 11, 7, 12]);
		const afterOslo = steps.findIndex((s) => s.line === 11);
		expect(lists(steps[afterOslo]!).map((l) => l.items.length)).toEqual([0]);
		const end = steps.at(-1)!;
		expect(lists(end).map((l) => l.items.map((i) => i.repr))).toEqual([
			["'Ann'", "'Cy'"],
			["'Bo'"]
		]);
	});

	it('prints the dict of lists', () => {
		expect(steps.map((s) => s.out).join('')).toBe("{'Oslo': ['Ann', 'Cy'], 'Rome': ['Bo']}\n");
	});
});

describe.skipIf(!hasVenvPython())('collections/nested-data (Python in .venv)', () => {
	it('books: the output the text describes', () => {
		expect(runProgram(examples.books).stdout).toBe(
			"Emma\nDune 1965\nEmma 1815\nUlysses 1922\n['Dune', 'Ulysses']\n12\n4.0\n"
		);
	});

	it('groups: the output the text describes', () => {
		expect(runProgram(examples.groups).stdout).toBe(
			"{'a': ['Ann', 'Bo', 'Di'], 'b': ['Cy']}\n3\nCy\n"
		);
	});

	it('Predict: each record is changed through the loop variable', () => {
		expect(runProgram(examples.predict).stdout).toBe("[{'n': 10}, {'n': 20}]\n");
	});

	it('trace code prints what the text says', () => {
		expect(runProgram(specs.records.code).stdout).toBe('Emma\n5\n8\n');
	});

	it('TryThis: a third book before total = 0 makes the total 13', () => {
		const code = specs.records.code.replace(
			'total = 0',
			'books.append({"title": "Ulysses", "rating": 5})\ntotal = 0'
		);
		expect(runProgram(code).stdout).toBe('Emma\n5\n13\n');
	});

	it('TryThis: >= 3 keeps all three titles', () => {
		expect(runProgram(examples.books.replace('>= 4', '>= 3')).stdout).toContain(
			"['Dune', 'Emma', 'Ulysses']\n"
		);
	});

	it('grouping: the dict of lists, then a summary per city', () => {
		expect(runProgram(examples.grouping).stdout).toBe(
			"{'Oslo': ['Ann', 'Cy'], 'Rome': ['Bo']}\nOslo 2 ['Ann', 'Cy']\nRome 1 ['Bo']\n"
		);
	});

	it('mistake: appending before the list exists is a KeyError', () => {
		const code = examples.grouping.replace(
			'    if city not in by_city:\n        by_city[city] = []\n',
			''
		);
		expect(code).not.toContain('not in');
		expect(lastLine(code)).toBe("KeyError: 'Oslo'");
	});

	it('mistakes: wrong key, key on the list, repeated dict, different keys', () => {
		const books = 'books = [{"title": "Dune", "rating": 4}, {"title": "Emma", "score": 3}]\n';
		expect(lastLine(`${books}print(books[1]["titel"])`)).toBe("KeyError: 'titel'");
		expect(lastLine('groups = {"a": []}\ngroups["c"].append("Di")')).toBe("KeyError: 'c'");
		expect(lastLine(`${books}print(books["title"])`)).toBe(
			'TypeError: list indices must be integers or slices, not str'
		);
		expect(
			runProgram('rows = [{"n": 0}] * 2\nrows[0]["n"] = 1\nprint(rows)\nprint(rows[1])').stdout
		).toBe("[{'n': 1}, {'n': 1}]\n{'n': 1}\n");
		expect(lastLine(`${books}for book in books:\n    print(book["rating"])`)).toBe(
			"KeyError: 'rating'"
		);
	});

	it('sorting the books by year (chapter 12): Emma, Ulysses, Dune', () => {
		const code = `${examples.books}\nfor book in sorted(books, key=lambda book: book["year"]):\n    print(book["title"])`;
		expect(runProgram(code).stdout).toMatch(/Emma\nUlysses\nDune\n$/);
	});
});
