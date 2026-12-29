import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import { describeStep } from '#lib/viz/steps.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('objects/inheritance-isinstance step-through', () => {
	const trace = traces.traces.square;
	const steps = trace.steps as TraceStep[];
	const cls = (i: number, name: string) =>
		steps[i]!.heap.find((o) => o.kind === 'class' && o.name === name) as Extract<
			HeapObject,
			{ kind: 'class' }
		>;

	it('has fifteen steps', () => {
		expect(steps).toHaveLength(15);
		expect(steps.map((s) => s.line)).toEqual([
			1,
			12,
			21,
			14,
			3,
			3,
			15,
			15,
			22,
			9,
			9,
			23,
			18,
			18,
			null
		]);
	});

	it('Square lists only __init__ and area, with Shape as its base; describe stays in Shape', () => {
		expect(cls(2, 'Square').bases).toEqual(['Shape']);
		expect(cls(2, 'Square').attrs.map((a) => a.name)).toEqual(['__init__', 'area']);
		expect(cls(2, 'Shape').bases).toEqual([]);
		expect(cls(2, 'Shape').attrs.map((a) => a.name)).toEqual(['__init__', 'area', 'describe']);
	});

	it('super().__init__ enters a second __init__ frame whose self is the same object', () => {
		const frames = steps[4]!.frames;
		expect(frames.map((f) => f.name)).toEqual(['Global', '__init__', '__init__']);
		const selves = frames.slice(1).map((f) => f.vars.find((b) => b.name === 'self')!.value);
		expect(selves[0]).toEqual(selves[1]);
		expect(frames[1]!.vars.map((b) => b.name)).toEqual(['self', 'side']);
		expect(frames[2]!.vars.map((b) => b.name)).toEqual(['self', 'name']);
	});

	it('the object holds name, then side', () => {
		const inst = (i: number) =>
			steps[i]!.heap.find((o) => o.kind === 'instance') as Extract<
				HeapObject,
				{ kind: 'instance' }
			>;
		expect(inst(3).attrs).toEqual([]);
		expect(inst(5).attrs.map((a) => a.name)).toEqual(['name']);
		expect(inst(7).attrs.map((a) => a.name)).toEqual(['name', 'side']);
	});

	it('describe() is inherited, area() is the override', () => {
		expect(steps[10]!.retval).toMatchObject({ repr: "'a square'" });
		expect(steps[13]!.retval).toMatchObject({ repr: '9' });
		expect(steps[11]!.out).toBe('a square\n');
		expect(steps.map((s) => s.out).join('')).toBe('a square\n9\n');
	});

	it('the player words the calls as the text says', () => {
		expect(describeStep(trace as never, 3, 'en')[0]).toBe(
			'A new Square object is made, and `__init__()` is called to set it up: `self` points to it.'
		);
		expect(describeStep(trace as never, 9, 'en')[0]).toBe(
			'`sq.describe()` is called: a new frame holds its names, and `self` points to the same Square object as `sq`.'
		);
		expect(describeStep(trace as never, 12, 'en')[0]).toBe(
			'`sq.area()` is called: a new frame holds its names, and `self` points to the same Square object as `sq`.'
		);
	});
});

describe.skipIf(!hasVenvPython())('objects/inheritance-isinstance (Python in .venv)', () => {
	it('the step-through code prints a square and 9', () => {
		expect(runProgram(specs.square.code).stdout).toBe('a square\n9\n');
	});

	it('without super().__init__ the parent attribute is missing', () => {
		const r = runProgram(examples.noSuper);
		expect(r.stdout).toBe('3\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			"AttributeError: 'Square' object has no attribute 'name'"
		);
	});

	it('isinstance, type is, issubclass', () => {
		expect(runProgram(examples.kinds).stdout).toBe('True\nTrue\nFalse\nTrue\nTrue\n');
	});

	it('JSONDecodeError is a ValueError', () => {
		expect(runProgram(examples.family).stdout).toBe('JSONDecodeError\nTrue\n');
	});

	it('Predict output: the override is used inside the inherited method', () => {
		expect(runProgram(examples.predict).stdout).toBe('I say woof\nI say ...\n');
	});

	it('a typo in an override adds a method and the parent area() still runs', () => {
		expect(runProgram(examples.typo).stdout).toBe('0\n');
	});

	it('a class without a base inherits from object', () => {
		expect(runSnippet('class A:\n    pass\n\n\nprint(A.__bases__ == (object,))')).toBe('True\n');
		expect(runSnippet('print(isinstance(1, object))')).toBe('True\n');
	});

	it('TryThis: deleting the super call stops describe() with an AttributeError', () => {
		const code = specs.square.code.replace('        super().__init__("square")\n', '');
		const r = runProgram(code);
		expect(r.stdout).toBe('');
		expect(lastLine(code)).toBe("AttributeError: 'Square' object has no attribute 'name'");
	});

	it('TryThis: deleting Square.area makes the inherited one print 0', () => {
		const code = specs.square.code.replace(
			'    def area(self):\n        return self.side * self.side',
			'    pass'
		);
		expect(runProgram(code).stdout).toBe('a square\n0\n');
	});

	it('TryThis: isinstance(sq, int) is False', () => {
		expect(runProgram(examples.kinds + '\nprint(isinstance(sq, int))').stdout).toMatch(/False\n$/);
	});

	it('a Car has an Engine, it is not a kind of Engine', () => {
		const code =
			'class Engine:\n    pass\n\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n\n\nprint(isinstance(Car(), Engine))';
		expect(runProgram(code).stdout).toBe('False\n');
	});
});
