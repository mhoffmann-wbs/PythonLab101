import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('functions/def-and-return step-through', () => {
	const steps = traces.traces.area.steps as TraceStep[];
	const frameNames = (i: number) => steps[i]!.frames.map((f) => f.name);
	const vars = (i: number, frame: number) =>
		Object.fromEntries(
			steps[i]!.frames[frame]!.vars.map((b) => [b.name, 'repr' in b.value ? b.value.repr : '#'])
		);

	it('def makes area point to a function object; no frame for area yet', () => {
		expect(frameNames(1)).toEqual(['Global']);
		const ref = steps[1]!.frames[0]!.vars[0]!.value;
		expect('ref' in ref && steps[1]!.heap.find((o) => o.id === ref.ref)!.kind).toBe('function');
	});

	it('the call makes a frame area with width=4, height=5', () => {
		expect(frameNames(2)).toEqual(['Global', 'area']);
		expect(vars(2, 1)).toEqual({ width: '4', height: '5' });
		expect(vars(3, 1)).toEqual({ width: '4', height: '5', result: '20' });
	});

	it('the return step shows 20 with the frame still there; the next step has no frame', () => {
		expect(steps[4]!.event).toBe('return');
		expect(steps[4]!.retval).toEqual({ repr: '20', type: 'int' });
		expect(frameNames(4)).toEqual(['Global', 'area']);
		expect(frameNames(5)).toEqual(['Global']);
		expect(vars(5, 0)).toMatchObject({ room: '20' });
	});
});

describe('functions/def-and-return: several return values', () => {
	const steps = traces.traces.spread.steps as TraceStep[];
	const ret = steps.findIndex((s) => s.event === 'return');
	const globals = (i: number) =>
		Object.fromEntries(
			steps[i]!.frames[0]!.vars.map((b) => [b.name, 'repr' in b.value ? b.value.repr : '#'])
		);

	it('in the frame of spread, low is 9 and high is 17', () => {
		const vars = steps[ret]!.frames[1]!.vars.map((b) => [
			b.name,
			'repr' in b.value ? b.value.repr : '#'
		]);
		expect(vars).toEqual(
			expect.arrayContaining([
				['low', '9'],
				['high', '17']
			])
		);
	});

	it('the return value is one tuple object (9, 17)', () => {
		const rv = steps[ret]!.retval!;
		if (!('ref' in rv)) throw new Error('retval is inline');
		const o = steps[ret]!.heap.find((x) => x.id === rv.ref) as {
			kind: string;
			items: { repr: string }[];
		};
		expect(o.kind).toBe('tuple');
		expect(o.items.map((i) => i.repr)).toEqual(['9', '17']);
	});

	it('the next step: frame and tuple gone, coldest 9, warmest 17; output 9 17', () => {
		const next = steps[ret + 1]!;
		expect(next.frames.map((f) => f.name)).toEqual(['Global']);
		expect(next.heap.some((o) => o.kind === 'tuple')).toBe(false);
		expect(globals(ret + 1)).toMatchObject({ coldest: '9', warmest: '17' });
		expect(steps.map((s) => s.out).join('')).toBe('9 17\n');
	});
});

describe.skipIf(!hasVenvPython())('functions/def-and-return (Python in .venv)', () => {
	it('Predict: HI, then None', () => {
		expect(runProgram(examples.predict).stdout).toBe('HI\nNone\n');
	});

	it('area: 20, then 7', () => {
		expect(runProgram(examples.area).stdout).toBe('20\n7\n');
	});

	it('TryThis: area(10, 3) is 30; three parameters need three arguments', () => {
		expect(runProgram(examples.area + '\nprint(area(10, 3))').stdout).toBe('20\n7\n30\n');
		const code = examples.area
			.replace('width * height', 'width * height * depth')
			.replace('(width, height)', '(width, height, depth)');
		expect(lastLine(code)).toBe(
			"TypeError: area() missing 1 required positional argument: 'depth'"
		);
	});

	it('TryThis: a line after return does not run (Edit code)', () => {
		const code = 'def f():\n    return 1\n    print("never")\n\nprint(f())';
		expect(runProgram(code).stdout).toBe('1\n');
	});

	it('early: negative, then not negative', () => {
		expect(runProgram(examples.early).stdout).toBe('negative\nnot negative\n');
	});

	it('divmod: 2 h 15 min, the tuple prints as (2, 15)', () => {
		expect(runProgram(examples.divmod).stdout).toBe('2 h 15 min\n(2, 15)\n');
	});

	it('mistake: the whole tuple plus 1 is a TypeError', () => {
		expect(
			lastLine(
				'def spread(numbers):\n    return min(numbers), max(numbers)\n\n\nresult = spread([12, 17, 9, 14])\nprint(result)\nprint(result + 1)'
			)
		).toBe('TypeError: can only concatenate tuple (not "int") to tuple');
		expect(
			runProgram(
				'def spread(numbers):\n    return min(numbers), max(numbers)\n\n\nprint(spread([12, 17, 9, 14]))'
			).stdout
		).toBe('(9, 17)\n');
	});

	it('mistakes: None + 1; result is not defined outside', () => {
		expect(lastLine('def shout(w):\n    print(w)\n\ntotal = shout("hi") + 1')).toBe(
			"TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'"
		);
		expect(
			lastLine(
				examples.area.replace(
					'return width * height',
					'result = width * height\n    return result'
				) + '\nprint(result)'
			)
		).toBe("NameError: name 'result' is not defined");
	});
});
