import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('stdlib/import-and-namespaces step-through', () => {
	const steps = traces.traces.imports.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const obj = (i: number, id: number) => steps[i]!.heap.find((o) => o.id === id) as HeapObject;

	it('has ten steps', () => {
		expect(steps).toHaveLength(10);
	});

	it('import math binds one name to a module object', () => {
		expect(steps[0]!.frames[0]!.vars).toEqual([]);
		const id = ref(1, 'math')!;
		expect(steps[1]!.frames[0]!.vars.map((b) => b.name)).toEqual(['math']);
		expect(obj(1, id)).toMatchObject({ kind: 'module', name: 'math' });
	});

	it('from math import sqrt binds sqrt to a function object, the module stays', () => {
		const sqrt = obj(2, ref(2, 'sqrt')!);
		expect(sqrt.kind).toBe('function');
		expect(sqrt).toMatchObject({ name: 'sqrt' });
		expect(obj(2, ref(2, 'math')!).kind).toBe('module');
		expect(ref(2, 'math')).not.toBe(ref(2, 'sqrt'));
		expect(steps[2]!.heap).toHaveLength(2);
	});

	it('the alias m points to the same module object, no second copy', () => {
		expect(ref(3, 'm')).toBe(ref(3, 'math'));
		expect(steps[3]!.heap.filter((o) => o.kind === 'module')).toHaveLength(1);
	});

	it('values and output the text states', () => {
		const v = (i: number, n: string) => {
			const x = steps[i]!.frames[0]!.vars.find((b) => b.name === n)!.value;
			return 'repr' in x ? x.repr : null;
		};
		expect(v(5, 'area')).toBe('12.566370614359172');
		expect(v(7, 'side')).toBe('5.0');
		expect(steps[6]!.out).toBe('12.57\n');
		expect(steps.map((s) => s.out).join('')).toBe('12.57\n5.0\n3.0 True\n');
	});
});

describe.skipIf(!hasVenvPython())('stdlib/import-and-namespaces (Python in .venv)', () => {
	it('circle: the output the text states', () => {
		expect(runProgram(examples.circle).stdout).toBe('28.27\n7.0\nmodule\n');
	});

	it('names: three ways to import', () => {
		expect(runProgram(examples.names).stdout).toBe('2\n4.0\n2\nTrue False\n');
	});

	it('clash: star import replaces pow; in the other order it replaces your pi', () => {
		expect(runProgram('print(pow(2, 3))').stdout).toBe('8\n');
		expect(runProgram(examples.clash).stdout).toBe('8.0\n3\n');
		expect(runProgram('pi = 3\nfrom math import *\nprint(pi)').stdout).toBe('3.141592653589793\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('5 True\n4\n-1\n');
	});

	it('own pi and math.pi live side by side', () => {
		expect(runProgram('import math\npi = 3\nprint(pi, math.pi)').stdout).toBe(
			'3 3.141592653589793\n'
		);
	});

	it('TryThis: print(sqrt) shows the function object', () => {
		const out = runProgram(`${specs.imports.code}\nprint(sqrt)`).stdout;
		expect(out.trimEnd().split('\n').at(-1)).toBe('<built-in function sqrt>');
	});

	it('TryThis: a misspelled name in the module', () => {
		const code = specs.imports.code.replace('m.sqrt(9)', 'm.squareroot(9)');
		expect(lastLine(code)).toBe("AttributeError: module 'math' has no attribute 'squareroot'");
	});

	it('mistakes: unknown module, unknown name with and without hint, bare name', () => {
		expect(lastLine('import maths')).toBe("ModuleNotFoundError: No module named 'maths'");
		expect(lastLine('import math\nmath.squareroot(4)')).toBe(
			"AttributeError: module 'math' has no attribute 'squareroot'"
		);
		expect(lastLine('import math\nmath.sqroot(4)')).toBe(
			"AttributeError: module 'math' has no attribute 'sqroot'. Did you mean: 'sqrt'?"
		);
		expect(lastLine('import math\nsqrt(4)')).toBe("NameError: name 'sqrt' is not defined");
		expect(runProgram('from math import sqrt\nprint(math)').error!.traceback).toContain(
			"NameError: name 'math' is not defined"
		);
	});
});
