import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import files from './files.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string, f?: Record<string, string>) =>
	runProgram(code, { files: f }).error!.traceback.trimEnd().split('\n').at(-1);

describe('files-data/csv step-through', () => {
	const steps = traces.traces.total.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const dict = (i: number) =>
		steps[i]!.heap.find((o) => o.id === ref(i, 'row')) as HeapObject & {
			entries: { repr: string }[][];
		};
	const entries = (i: number) => dict(i).entries.map((e) => e.map((x) => x.repr));

	it('has seventeen steps', () => {
		expect(steps).toHaveLength(17);
	});

	it('every row is a new dict of strings', () => {
		expect(entries(4)).toEqual([
			["'fruit'", "'apple'"],
			["'kilos'", "'3'"]
		]);
		expect(entries(7)).toEqual([
			["'fruit'", "'pear'"],
			["'kilos'", "'2'"]
		]);
		expect(entries(12)).toEqual([
			["'fruit'", "'plum'"],
			["'kilos'", "'4'"]
		]);
		expect(new Set([4, 7, 12].map((i) => ref(i, 'row'))).size).toBe(3);
	});

	it('int() makes a new number; the dict keeps the string', () => {
		const kilos = steps[5]!.frames[0]!.vars.find((b) => b.name === 'kilos')!.value;
		expect(kilos).toEqual({ repr: '3', type: 'int' });
		expect(entries(5)[1]).toEqual(["'kilos'", "'3'"]);
	});

	it('total goes 0, 3, 5, 9 and the program prints 9', () => {
		const total = (i: number) => steps[i]!.frames[0]!.vars.find((b) => b.name === 'total')!.value;
		expect([5, 6, 9, 12].map((i) => (total(i) as { repr: string }).repr)).toEqual([
			'0',
			'3',
			'5',
			'9'
		]);
		expect(steps.map((s) => s.out).join('')).toBe('9\n');
	});
});

describe.skipIf(!hasVenvPython())('files-data/csv (Python in .venv)', () => {
	it('split by hand cuts a quoted value apart', () => {
		expect(runProgram(examples.split, { files: files.people }).stdout).toBe(
			"['name', 'place']\n['Ada', '\"Berlin', ' Germany\"']\n['Bo', 'Paris']\n"
		);
	});

	it('reader: header and rows as lists of strings', () => {
		expect(runProgram(examples.reader, { files: files.sales }).stdout).toBe(
			"['fruit', 'kilos']\n['apple', '3']\n['pear', '2']\n['plum', '4']\n"
		);
	});

	it('DictReader: a list of dicts', () => {
		expect(runProgram(examples.dicts, { files: files.sales }).stdout).toBe(
			"[{'fruit': 'apple', 'kilos': '3'}, {'fruit': 'pear', 'kilos': '2'}, {'fruit': 'plum', 'kilos': '4'}]\napple\n"
		);
	});

	it('write: quotes only where needed', () => {
		const r = runProgram(examples.write);
		expect(r.error).toBeNull();
		expect(r.stdout).toBe('name,place\nAda,"Berlin, Germany"\nBo,Paris\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict, { files: files.people }).stdout).toBe(
			'2 place\n2 Berlin, Germany\n2 Paris\n'
		);
	});

	it('the trace program and the TryThis tasks', () => {
		const code = specs.total.code;
		const f = files.sales;
		expect(runProgram(code, { files: f }).stdout).toBe('9\n');
		expect(lastLine(code.replace('int(row["kilos"])', 'row["kilos"]'), f)).toBe(
			"TypeError: unsupported operand type(s) for +: 'int' and 'str'"
		);
		expect(runProgram(code.replace('int(', 'float('), { files: f }).stdout).toBe('9.0\n');
	});

	it('mistakes', () => {
		const f = files.sales;
		const header = `import csv

with open("sales.csv", newline="", encoding="utf-8") as f:
    for row in csv.reader(f):
        print(int(row[1]))`;
		expect(lastLine(header, f)).toBe("ValueError: invalid literal for int() with base 10: 'kilos'");
		expect(runProgram('print("3" + "2")').stdout).toBe('32\n');
		expect(lastLine('print(sum(["3", "2"]))')).toBe(
			"TypeError: unsupported operand type(s) for +: 'int' and 'str'"
		);
		const key = `import csv

with open("sales.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["Kilos"])`;
		expect(lastLine(key, f)).toBe("KeyError: 'Kilos'");
	});

	it('DictWriter: a header from fieldnames, one line per dict; a missing key is an empty value', () => {
		const r = runProgram(examples.dictWrite);
		expect(r.stdout).toBe('name,place\nAda,Berlin\nBo,Paris\n');
		const missing = examples.dictWrite.replace(
			'{"name": "Bo", "place": "Paris"}',
			'{"name": "Bo"}'
		);
		expect(runProgram(missing).stdout).toBe('name,place\nAda,Berlin\nBo,\n');
	});

	it('mistake: a key that is not in fieldnames', () => {
		const extra = examples.dictWrite.replace('"place": "Paris"}', '"place": "Paris", "age": 36}');
		expect(lastLine(extra)).toBe("ValueError: dict contains fields not in fieldnames: 'age'");
	});
});
