import { describe, expect, it } from 'vitest';
import { hasVenvPython, runFailing, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runFailing(code).stderr.trimEnd().split('\n').at(-1);

describe('stdlib/math step-through', () => {
	const steps = traces.traces.distance.steps as TraceStep[];
	const ref = (i: number, frame: number, name: string) => {
		const v = steps[i]!.frames[frame]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const repr = (i: number, frame: number, name: string) => {
		const v = steps[i]!.frames[frame]!.vars.find((b) => b.name === name)?.value;
		return v && 'repr' in v ? v.repr : null;
	};

	it('has twelve steps', () => {
		expect(steps).toHaveLength(12);
	});

	it('import math gives one global name that points to a module object', () => {
		expect(steps[1]!.frames[0]!.vars.map((b) => b.name)).toEqual(['math']);
		const id = ref(1, 0, 'math')!;
		expect(steps[1]!.heap.find((o) => o.id === id)).toMatchObject({ kind: 'module', name: 'math' });
	});

	it('a and b point to the same two tuples as home and cafe', () => {
		const call = steps.findIndex((s) => s.frames.length === 2);
		expect(ref(call, 1, 'a')).toBe(ref(call, 0, 'home'));
		expect(ref(call, 1, 'b')).toBe(ref(call, 0, 'cafe'));
		expect(steps[call]!.heap.filter((o) => o.kind === 'tuple')).toHaveLength(2);
	});

	it('dx is 3, dy is 4, the function returns 5.0', () => {
		const ret = steps.find((s) => s.event === 'return')!;
		const i = steps.indexOf(ret);
		expect(repr(i, 1, 'dx')).toBe('3');
		expect(repr(i, 1, 'dy')).toBe('4');
		expect(ret.retval).toMatchObject({ repr: '5.0' });
	});

	it('walk holds 5.0 and the output is two lines of 5.0', () => {
		expect(repr(9, 0, 'walk')).toBe('5.0');
		expect(steps[10]!.out).toBe('5.0\n');
		expect(steps.map((s) => s.out).join('')).toBe('5.0\n5.0\n');
	});
});

describe.skipIf(!hasVenvPython())('stdlib/math (Python in .venv)', () => {
	it('constants: pi, circle area, pow and sqrt against ** ', () => {
		expect(runProgram(examples.constants).stdout).toBe(
			'3.141592653589793\n12.57\n8.0 8\n4.0 4.0\n'
		);
	});

	it('rounding: floor, ceil, int, round, banker rounding', () => {
		expect(runProgram(examples.rounding).stdout).toBe('2 3 2 3\n-3 -2 -2 -3\n2 4 2.57\n');
	});

	it('floats: == fails, isclose succeeds', () => {
		expect(runProgram(examples.floats).stdout).toBe('False\n0.30000000000000004\nTrue\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('-2 -1 -2 -1\n');
	});

	it('the trace code prints 5.0 twice', () => {
		expect(runProgram(specs.distance.code).stdout).toBe('5.0\n5.0\n');
	});

	it('TryThis: the same point twice gives 0.0', () => {
		const code = specs.distance.code.replace('cafe = (4, 6)', 'cafe = (1, 2)');
		expect(runProgram(code).stdout).toBe('0.0\n5.0\n');
	});

	it('TryThis: hypot in the function gives 5.0 as well', () => {
		const code = specs.distance.code.replace(
			'return math.sqrt(dx**2 + dy**2)',
			'return math.hypot(dx, dy)'
		);
		expect(runProgram(code).stdout).toBe('5.0\n5.0\n');
	});

	it('mistakes: missing import, missing prefix, negative root, int is not round', () => {
		expect(lastLine('print(math.sqrt(16))')).toBe(
			"NameError: name 'math' is not defined. Did you forget to import 'math'?"
		);
		expect(lastLine('import math\nprint(sqrt(16))')).toBe("NameError: name 'sqrt' is not defined");
		expect(lastLine('import math\nmath.sqrt(-1)')).toBe(
			'ValueError: expected a nonnegative input, got -1.0'
		);
		expect(runProgram('print(int(2.9))').stdout).toBe('2\n');
	});
});
