import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { Binding, HeapObject, Trace, TraceStep } from '#lib/python/traceTypes.ts';
import { describeStep } from '#lib/viz/steps.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-throughs, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

type Holder = HeapObject & { attrs: Binding[] };
const attrs = (steps: TraceStep[], i: number, id: number) =>
	Object.fromEntries(
		(steps[i]!.heap.find((o) => o.id === id) as Holder).attrs.map((b) => [
			b.name,
			'ref' in b.value ? `@${b.value.ref}` : b.value.repr
		])
	);
const globalRef = (steps: TraceStep[], i: number, name: string) => {
	const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
	return v && 'ref' in v ? v.ref : null;
};

describe('objects/class-vs-instance-vars shadow step-through', () => {
	const trace = traces.traces.shadow as unknown as Trace;
	const steps = trace.steps;
	const dog = globalRef(steps, 1, 'Dog')!;
	const a = globalRef(steps, 5, 'a')!;
	const b = globalRef(steps, 9, 'b')!;

	it('has 15 steps and the class statement is one step', () => {
		expect(steps).toHaveLength(15);
		expect(steps[1]!.heap.map((o) => o.kind)).toEqual(['class', 'function']);
		expect(Object.keys(attrs(steps, 1, dog))).toEqual(['kind', 'count', '__init__']);
		expect(attrs(steps, 1, dog).kind).toBe("'dog'");
	});

	it('name goes on the object, count on the class', () => {
		expect(attrs(steps, 3, 3)).toEqual({ name: "'Rex'" });
		expect(attrs(steps, 3, dog).count).toBe('0');
		expect(attrs(steps, 4, dog).count).toBe('1');
		expect(attrs(steps, 8, dog).count).toBe('2');
		expect(attrs(steps, 8, a)).toEqual({ name: "'Rex'" });
	});

	it('b.kind shadows: an attribute on b only, the class is unchanged', () => {
		expect(attrs(steps, 10, b)).toEqual({ name: "'Luna'", kind: "'wolf'" });
		expect(attrs(steps, 10, a)).toEqual({ name: "'Rex'" });
		expect(attrs(steps, 10, dog).kind).toBe("'dog'");
		expect(steps[11]!.out).toBe('dog wolf\n');
	});

	it('Dog.kind changes the class; a sees it, b keeps its own', () => {
		expect(attrs(steps, 12, dog).kind).toBe("'pet'");
		expect(attrs(steps, 12, b).kind).toBe("'wolf'");
		expect(steps[13]!.out).toBe('pet wolf\n');
		expect(steps.map((s) => s.out).join('')).toBe('dog wolf\npet wolf\n2\n');
	});

	it('step sentences', () => {
		expect(describeStep(trace, 1, 'en')[0]).toBe('`Dog` now points to a new class.');
		expect(describeStep(trace, 3, 'en')[0]).toBe("`self.name` is now `'Rex'`.");
		expect(describeStep(trace, 4, 'en').join(' ')).toContain('`Dog.count` is now `1`.');
		expect(describeStep(trace, 10, 'en')[0]).toBe("`b.kind` is now `'wolf'`.");
		expect(describeStep(trace, 12, 'en')[0]).toBe("`Dog.kind` is now `'pet'`.");
	});
});

describe('objects/class-vs-instance-vars shared step-through', () => {
	const trace = traces.traces.shared as unknown as Trace;
	const steps = trace.steps;
	const dog = globalRef(steps, 1, 'Dog')!;

	it('has 12 steps; the class holds tricks pointing at an empty list', () => {
		expect(steps).toHaveLength(12);
		const list = attrs(steps, 1, dog).tricks!;
		expect(list).toMatch(/^@/);
		const obj = steps[1]!.heap.find((o) => o.id === Number(list.slice(1))) as HeapObject & {
			items: unknown[];
		};
		expect(obj.kind).toBe('list');
		expect(obj.items).toEqual([]);
	});

	it('both objects only have name; the class list changes in place', () => {
		const a = globalRef(steps, 7, 'a')!;
		const b = globalRef(steps, 7, 'b')!;
		expect(attrs(steps, 9, a)).toEqual({ name: "'Rex'" });
		expect(attrs(steps, 9, b)).toEqual({ name: "'Luna'" });
		const listId = Number(attrs(steps, 9, dog).tricks!.slice(1));
		const items = (i: number) =>
			(
				steps[i]!.heap.find((o) => o.id === listId) as HeapObject & { items: { repr: string }[] }
			).items.map((x) => x.repr);
		expect(items(8)).toEqual([]);
		expect(items(10)).toEqual(["'sit'"]);
		expect(attrs(steps, 10, a)).toEqual({ name: "'Rex'" });
		expect(steps[11]!.out).toBe("['sit']\n");
	});
});

describe.skipIf(!hasVenvPython())('objects/class-vs-instance-vars (Python in .venv)', () => {
	it('lookup: kind is read from the class, vars holds only name', () => {
		expect(runProgram(examples.lookup).stdout).toBe("dog\n{'name': 'Rex'}\nFalse\n");
	});

	it('Predict: self.total += 1 creates instance attributes, the class stays 0', () => {
		expect(runProgram(examples.predict).stdout).toBe('1 1 0\n');
	});

	it('fixed: one list per object', () => {
		expect(runProgram(examples.fixed).stdout).toBe("['sit'] []\n");
	});

	it('trace code prints what the text says', () => {
		expect(runProgram(specs.shadow.code).stdout).toBe('dog wolf\npet wolf\n2\n');
		expect(runProgram(specs.shared.code).stdout).toBe("['sit']\n");
	});

	it('TryThis: vars(b) holds name and kind, not count; assignment through the object leaves the class', () => {
		const code = `${specs.shadow.code}\nprint(vars(b))\nprint(Dog.kind, a.kind)`;
		expect(runProgram(code).stdout).toBe(
			"dog wolf\npet wolf\n2\n{'name': 'Luna', 'kind': 'wolf'}\npet pet\n"
		);
		const before = specs.shadow.code.split('\n').slice(0, 12).join('\n');
		expect(runProgram(`${before}\nprint(Dog.kind)`).stdout).toBe('dog\n');
	});

	it('TryThis: self.tricks + [trick] makes a list on a and leaves the class list', () => {
		const code = specs.shared.code.replace(
			'self.tricks.append(trick)',
			'self.tricks = self.tricks + [trick]'
		);
		expect(runProgram(code).stdout).toBe('[]\n');
	});

	it('vars shows a class variable only after the object shadowed it', () => {
		const code =
			'class A:\n    x = 1\n\n\na = A()\nprint(vars(a))\na.x = 2\nprint(vars(a))\nprint(A.x)';
		expect(runProgram(code).stdout).toBe("{}\n{'x': 2}\n1\n");
	});

	it('mistake: count += 1 without a prefix', () => {
		const code =
			'class Dog:\n    count = 0\n\n    def __init__(self):\n        count += 1\n\n\nDog()';
		expect(lastLine(code)).toBe(
			"UnboundLocalError: cannot access local variable 'count' where it is not associated with a value"
		);
	});
});
