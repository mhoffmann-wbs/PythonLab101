import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('objects/objects-and-methods step-through', () => {
	const steps = traces.traces.methods.steps as TraceStep[];
	const value = (i: number, name: string) =>
		steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
	const ref = (i: number, name: string) => {
		const v = value(i, name);
		return v && 'ref' in v ? v.ref : null;
	};
	const heap = (i: number, id: number | null) =>
		steps[i]!.heap.find((o) => o.id === id) as HeapObject;

	it('has ten steps', () => {
		expect(steps).toHaveLength(10);
	});

	it('upper builds a new string, word is unchanged', () => {
		expect(value(3, 'loud')).toMatchObject({ repr: "'PYTHON'" });
		expect(value(3, 'word')).toMatchObject({ repr: "'python'" });
		expect(steps[3]!.out).toBe('python PYTHON\n');
	});

	it('append and sort change the same list; sort gives None', () => {
		const id = ref(4, 'numbers');
		expect(id).not.toBeNull();
		expect(ref(8, 'numbers')).toBe(id);
		expect(steps[8]!.heap.filter((o) => o.kind === 'list')).toHaveLength(1);
		expect((heap(4, id) as HeapObject & { kind: 'list' }).items).toHaveLength(3);
		expect(
			(heap(9, id) as HeapObject & { kind: 'list' }).items.map((v) => 'repr' in v && v.repr)
		).toEqual(['0', '1', '2', '3']);
		expect(value(7, 'result')).toMatchObject({ repr: 'None' });
	});

	it('shout is a bound method: self is the string, function is str.upper', () => {
		expect(value(6, 'shout')).toBeUndefined();
		const o = heap(7, ref(7, 'shout')) as HeapObject & { kind: 'method' };
		expect(o).toMatchObject({
			kind: 'method',
			name: 'upper',
			self: { repr: "'python'" },
			function: { repr: 'str.upper' }
		});
		expect(value(9, 'text')).toMatchObject({ repr: "'PYTHON'" });
		expect(steps.map((s) => s.out).join('')).toBe('python PYTHON\nPYTHON [0, 1, 2, 3] None\n');
	});
});

describe.skipIf(!hasVenvPython())('objects/objects-and-methods (Python in .venv)', () => {
	it('inspect: type, isinstance, dir', () => {
		expect(runProgram(examples.inspect).stdout).toBe("<class 'str'>\nTrue\nTrue\nFalse\n");
	});

	it('attributes: real, imag, date fields and weekday', () => {
		expect(runProgram(examples.attributes).stdout).toBe('3.0 4.0\n2026 12 28\n0\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe("None\n['apple', 'fig', 'pear']\nAda\n");
	});

	it('TryThis: sorted gives a new list, print of a bound method, dir names', () => {
		const sorted = specs.methods.code.replace('numbers.sort()', 'sorted(numbers)');
		expect(
			runProgram(`${sorted}\nprint(numbers, result)`).stdout.trimEnd().split('\n').at(-1)
		).toBe('[3, 1, 2, 0] [0, 1, 2, 3]');
		expect(
			runProgram(`${specs.methods.code}\nprint(shout)`).stdout.trimEnd().split('\n').at(-1)
		).toMatch(/^<built-in method upper of str object at 0x[0-9a-f]+>$/);
		expect(
			runSnippet(
				'text = "x"\nprint("lower" in dir(text), "split" in dir(text), "sort" in dir(text))'
			)
		).toBe('True True False\n');
	});

	it('mistakes', () => {
		expect(runProgram('word = "py"\nprint(word.upper)').stdout).toMatch(
			/^<built-in method upper of str object at 0x[0-9a-f]+>\n$/
		);
		expect(runProgram('word = "py"\nshout = word.upper\nprint(shout())').stdout).toBe('PY\n');
		expect(
			lastLine('numbers = [3, 1]\nnumbers = numbers.sort()\nprint(numbers)\nnumbers.append(5)')
		).toBe("AttributeError: 'NoneType' object has no attribute 'append'");
		expect(runProgram('numbers = [3, 1]\nnumbers = numbers.sort()\nprint(numbers)').stdout).toBe(
			'None\n'
		);
		expect(runProgram('name = "Ada"\nname.upper()\nprint(name)').stdout).toBe('Ada\n');
		expect(runProgram('name = "Ada"\nname = name.upper()\nprint(name)').stdout).toBe('ADA\n');
		expect(lastLine('[1, 2].upper()')).toBe(
			"AttributeError: 'list' object has no attribute 'upper'"
		);
	});
});
