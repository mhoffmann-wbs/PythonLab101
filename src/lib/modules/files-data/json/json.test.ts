import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import files from './files.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('files-data/json step-through', () => {
	const steps = traces.traces.recipe.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const heap = (i: number, id: number | null) =>
		steps[i]!.heap.find((o) => o.id === id) as HeapObject;

	it('has ten steps', () => {
		expect(steps).toHaveLength(10);
	});

	it('text stays a string; loads builds a dict with a nested list', () => {
		expect(ref(2, 'text')).toBeNull();
		expect(ref(2, 'recipe')).toBeNull();
		const dict = heap(3, ref(3, 'recipe')) as HeapObject & { kind: 'dict' };
		expect(dict.kind).toBe('dict');
		const items = dict.entries.find(([k]) => 'repr' in k && k.repr === "'items'")![1];
		expect('ref' in items).toBe(true);
		const list = heap(3, 'ref' in items ? items.ref : null) as HeapObject & { kind: 'list' };
		expect(list.kind).toBe('list');
		expect(list.items).toHaveLength(2);
		expect(steps[3]!.frames[0]!.vars.find((b) => b.name === 'first')).toBeUndefined();
		expect(steps[4]!.frames[0]!.vars.find((b) => b.name === 'first')!.value).toMatchObject({
			repr: "'flour'"
		});
	});

	it('the changes happen in place; the same objects, three items at the end', () => {
		expect(ref(8, 'recipe')).toBe(ref(3, 'recipe'));
		const list = heap(8, 3) as HeapObject & { kind: 'list' };
		expect(list.items).toHaveLength(3);
		expect(steps[8]!.frames[0]!.vars.find((b) => b.name === 'count')!.value).toMatchObject({
			repr: '3'
		});
		expect(steps.map((s) => s.out).join('')).toBe(
			'flour\n{"dish": "Pancakes", "servings": 6, "items": ["flour", "milk", "eggs"]}\n'
		);
	});
});

describe.skipIf(!hasVenvPython())('files-data/json (Python in .venv)', () => {
	it('loads: types and the mapping', () => {
		expect(runProgram(examples.loads).stdout).toBe(
			"{'city': 'Oslo', 'temp': -3.5, 'snow': True, 'wind': None, 'days': [1, 2]}\n" +
				"<class 'float'> <class 'list'>\nTrue True\n"
		);
	});

	it('dumps: one line and indented', () => {
		expect(runProgram(examples.dumps).stdout).toBe(
			'{"city": "Oslo", "snow": true, "wind": null, "days": [1, 2]}\n' +
				'{\n  "city": "Oslo",\n  "snow": true,\n  "wind": null,\n  "days": [\n    1,\n    2\n  ]\n}\n'
		);
	});

	it('roundtrip: tuple becomes list, int key becomes str', () => {
		expect(runProgram(examples.roundtrip).stdout).toBe(
			'{"1": "one", "pair": [3, 4]}\n' + "{'1': 'one', 'pair': [3, 4]}\n"
		);
	});

	it('load and dump with the seeded file', () => {
		const r = runProgram(examples.load, { files: files.settings });
		expect(r.error).toBeNull();
		expect(r.stdout).toBe('7\n');
		expect(r.files['settings.json']).toBe(
			'{\n  "volume": 9,\n  "muted": true,\n  "theme": "dark"\n}'
		);
		const compact = examples.load.replace(
			'json.dump(settings, f, indent=2)',
			'json.dump(settings, f)'
		);
		expect(runProgram(compact, { files: files.settings }).files['settings.json']).toBe(
			'{"volume": 9, "muted": true, "theme": "dark"}'
		);
	});

	it('invalid: single quotes are caught', () => {
		expect(runProgram(examples.invalid).stdout).toBe(
			'Not valid JSON: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)\n{}\n'
		);
		expect(
			runProgram(
				'import json\ntry:\n    json.loads("{\'a\': 1}")\nexcept ValueError:\n    print("caught")\n' +
					'print(issubclass(json.JSONDecodeError, ValueError))'
			).stdout
		).toBe('caught\nTrue\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('None\nFalse\n4\n[3.0, null]\n');
	});

	it('TryThis: vegan entry and a trailing comma', () => {
		const vegan = specs.recipe.code.replace('"servings"', '"vegan": false, "servings"');
		expect(runProgram(`${vegan}\nprint(recipe)`).stdout.trimEnd().split('\n').at(-1)).toContain(
			"'vegan': False"
		);
		expect(runProgram(vegan).stdout.trimEnd().split('\n').at(-1)).toContain('"vegan": false');
		expect(lastLine(specs.recipe.code.replace('"milk"]}', '"milk"],}'))).toContain(
			'json.decoder.JSONDecodeError: Illegal trailing comma before end of object'
		);
	});

	it('mistakes', () => {
		const err = (t: string) => lastLine(`import json\njson.loads(${JSON.stringify(t)})`);
		expect(err("{'volume': 7}")).toBe(
			'json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)'
		);
		expect(err('{"muted": True}')).toContain('Expecting value');
		expect(err('{"wind": None}')).toContain('Expecting value');
		expect(err('{"a": 1,}')).toContain('Illegal trailing comma before end of object');
	});

	it('ensure_ascii: escapes by default, the characters with False; both load back the same', () => {
		expect(runProgram(examples.umlauts).stdout).toBe(
			'{"name": "M\\u00fcnchen", "price": "5 \\u20ac"}\n{"name": "München", "price": "5 €"}\n'
		);
		const back = examples.umlauts.replace(
			/print\(json\.dumps\(city\)\)\n.*$/s,
			'a = json.loads(json.dumps(city))\nb = json.loads(json.dumps(city, ensure_ascii=False))\nprint(a == b == city)'
		);
		expect(runProgram(back).stdout).toBe('True\n');
	});
});
