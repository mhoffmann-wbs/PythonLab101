import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('functional/closures step-through', () => {
	const steps = traces.traces.counter.steps as TraceStep[];
	const names = (i: number) => steps[i]!.frames.map((f) => f.name);
	const tickRef = (i: number) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === 'tick')?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const fn = (i: number) => {
		const o = steps[i]!.heap.find((x) => x.id === tickRef(i));
		return o && o.kind === 'function' ? o : null;
	};
	const cellValue = (i: number) => {
		const b = fn(i)!.closure[0]!;
		const cell = steps[i]!.heap.find((x) => 'ref' in b.value && x.id === b.value.ref);
		return cell && cell.kind === 'cell' && cell.value && 'repr' in cell.value
			? cell.value.repr
			: null;
	};

	it('has 15 steps; the same code as in the spec', () => {
		expect(steps).toHaveLength(15);
		expect(specs.counter.code).toContain('nonlocal count');
	});

	it('def step makes a function that keeps a cell for count, holding 0', () => {
		expect(names(4)).toEqual(['Global', 'make_counter']);
		const inner = steps[4]!.heap.filter((o) => o.kind === 'function' && o.closure.length);
		expect(inner).toHaveLength(1);
		const b = (inner[0] as { closure: { name: string }[] }).closure[0]!;
		expect(b.name).toBe('count');
	});

	it('after the return the frame of make_counter is gone, tick keeps the function and the cell', () => {
		expect(names(6)).toEqual(['Global']);
		expect(fn(6)!.name).toBe('make_counter.step');
		expect(fn(6)!.closure.map((b) => b.name)).toEqual(['count']);
		expect(cellValue(6)).toBe('0');
	});

	it('the cell holds 1 after the first call and 2 after the second; output 1 then 2', () => {
		expect(names(7)).toEqual(['Global', 'step']);
		expect(cellValue(9)).toBe('1');
		expect(cellValue(10)).toBe('1');
		expect(cellValue(13)).toBe('2');
		expect(cellValue(14)).toBe('2');
		expect(steps.map((s) => s.out).join('')).toBe('1\n2\n');
	});
});

describe.skipIf(!hasVenvPython())('functional/closures (Python in .venv)', () => {
	it('multiplier: each function keeps its own factor', () => {
		expect(runProgram(examples.multiplier).stdout).toBe('10 15\n');
	});

	it('Predict: two counters do not share a count', () => {
		expect(runProgram(examples.predict).stdout).toBe('3 1\n');
	});

	it('without nonlocal: UnboundLocalError (3.14 message)', () => {
		expect(lastLine(examples.nolocal)).toBe(
			"UnboundLocalError: cannot access local variable 'count' where it is not associated with a value"
		);
	});

	it('TryThis: half(9) is 4.5; nonlocal makes the second call return 2', () => {
		expect(
			runProgram(examples.multiplier + '\nhalf = make_multiplier(0.5)\nprint(half(9))').stdout
		).toBe('10 15\n4.5\n');
		const fixed = examples.nolocal.replace(
			'        count += 1',
			'        nonlocal count\n        count += 1'
		);
		expect(runProgram(fixed + '\nprint(tick())').stdout).toBe('2\n');
	});

	it('mistake: return step() returns the value, not the function', () => {
		const code =
			'def make():\n    def step():\n        return 1\n\n    return step()\n\n\nprint(make())';
		expect(runProgram(code).stdout).toBe('1\n');
	});

	it('mistake: the loop trap gives 2, 2, 2; a default value fixes it', () => {
		expect(runProgram(examples.loop).stdout).toBe('[2, 2, 2]\n');
		expect(runProgram(examples.loopFix).stdout).toBe('[0, 1, 2]\n');
	});
});
