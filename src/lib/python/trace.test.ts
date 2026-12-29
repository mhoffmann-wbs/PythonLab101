import { describe, expect, it } from 'vitest';
import { hasVenvPython, traceSnippets } from './testing.ts';
import type { HeapObject, Trace, TraceStep, Value } from './traceTypes.ts';

// python/trace.py in CPython 3.14: the JSON shape of traceTypes.ts and what it shows.
const vars = (step: TraceStep, frame = -1) =>
	Object.fromEntries(step.frames.at(frame)!.vars.map((b) => [b.name, b.value]));
const obj = (step: TraceStep, value: Value | null | undefined): HeapObject => {
	if (!value || !('ref' in value)) throw new Error(`not a reference: ${JSON.stringify(value)}`);
	return step.heap.find((o) => o.id === value.ref)!;
};
const last = (trace: Trace) => trace.steps.at(-1)!;

describe.skipIf(!hasVenvPython())('trace.py', () => {
	const [alias, rebind, defaults, closure, generator, dog, ask, fails, endless, setOrder] =
		traceSnippets([
			{ code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(a)' },
			{ code: 'x = 300\ny = x\nx = x + 1', heap: 'all' },
			{ code: 'def add(item, box=[]):\n    box.append(item)\n    return box\n\nadd(1)\nadd(2)' },
			{
				code: 'def counter():\n    n = 0\n    def step():\n        nonlocal n\n        n += 1\n        return n\n    return step\n\nc = counter()\nc()'
			},
			{ code: 'def gen():\n    yield 1\n    yield 2\n\ng = gen()\nfirst = next(g)' },
			{
				code: 'class Dog:\n    sound = "woof"\n    def __init__(self, name):\n        self.name = name\n\nd = Dog("Rex")'
			},
			{ code: 'name = input("Name? ")\nprint(name.upper())', stdin: 'ada\n' },
			{ code: 'nums = [3, 1]\nprint(nums[5])' },
			{ code: 'while True:\n    pass', maxSteps: 10 },
			{ code: 's = {"pear", "fig", "kiwi", "plum"}' }
		]);

	it('records a step before every line, then the end, with the output in between', () => {
		expect(alias.steps.map((s) => [s.event, s.line])).toEqual([
			['line', 1],
			['line', 2],
			['line', 3],
			['line', 4],
			['end', null]
		]);
		expect(alias.steps.map((s) => s.out).join('')).toBe('[1, 2, 3]\n');
		expect(last(alias).out).toBe('[1, 2, 3]\n');
		expect(alias).toMatchObject({ truncated: false, error: null });
	});

	it('draws two names for one list as two references to one heap object', () => {
		const end = last(alias);
		expect(vars(end)).toEqual({ a: { ref: 1 }, b: { ref: 1 } });
		expect(end.heap).toEqual([
			{
				id: 1,
				type: 'list',
				kind: 'list',
				items: ['1', '2', '3'].map((repr) => ({ repr, type: 'int' })),
				more: 0
			}
		]);
	});

	it("with heap: 'all', rebinding points the name to a new object", () => {
		const before = rebind.steps[2]!;
		const after = last(rebind);
		expect(vars(before)).toEqual({ x: { ref: 1 }, y: { ref: 1 } });
		expect(vars(after)).toEqual({ x: { ref: 2 }, y: { ref: 1 } });
		expect(obj(after, vars(after).x)).toMatchObject({ kind: 'value', type: 'int', repr: '301' });
	});

	it('shows a function’s default list, shared by every call, and one frame per call', () => {
		const calls = defaults.steps.filter((s) => s.event === 'return');
		expect(calls.map((s) => s.frames.at(-1)!.id)).toEqual([2, 3]);
		const end = last(defaults);
		const add = obj(end, vars(end).add);
		expect(add).toMatchObject({ kind: 'function', name: 'add', builtin: false });
		if (add.kind !== 'function') return;
		const box = obj(end, add.defaults[0]!.value);
		expect(box).toMatchObject({ kind: 'list', items: [{ repr: '1' }, { repr: '2' }] });
		expect(calls.map((s) => s.retval)).toEqual([{ ref: box.id }, { ref: box.id }]);
	});

	it('shows a closure reading its variable through a cell', () => {
		const end = last(closure);
		const step = obj(end, vars(end).c);
		expect(step).toMatchObject({ kind: 'function', name: 'counter.step' });
		if (step.kind !== 'function') return;
		expect(step.closure.map((b) => b.name)).toEqual(['n']);
		expect(obj(end, step.closure[0]!.value)).toMatchObject({
			kind: 'cell',
			value: { repr: '1', type: 'int' }
		});
	});

	it('marks a yield, and shows a suspended generator with its line and locals', () => {
		const yielded = generator.steps.find((s) => s.event === 'yield')!;
		expect(yielded).toMatchObject({ line: 2, retval: { repr: '1', type: 'int' } });
		expect(yielded.frames.map((f) => f.name)).toEqual(['Global', 'gen']);
		const end = last(generator);
		expect(obj(end, vars(end).g)).toEqual({
			id: 2,
			type: 'generator',
			kind: 'generator',
			name: 'gen',
			state: 'suspended',
			line: 2,
			locals: []
		});
	});

	it('shows a class with its methods and an instance with its attributes', () => {
		const end = last(dog);
		const d = obj(end, vars(end).d);
		expect(d).toMatchObject({ kind: 'instance', type: 'Dog' });
		if (d.kind !== 'instance') return;
		expect(d.attrs).toEqual([{ name: 'name', value: { repr: "'Rex'", type: 'str' } }]);
		const cls = obj(end, d.cls);
		expect(cls).toMatchObject({ kind: 'class', name: 'Dog', bases: [] });
		if (cls.kind !== 'class') return;
		expect(cls.attrs.map((a) => a.name)).toEqual(['sound', '__init__']);
		const init = dog.steps.find((s) => s.frames.at(-1)!.name === '__init__')!;
		expect(vars(init).self).toEqual(vars(end).d);
	});

	it('draws a method of a built-in type, bound to its object, as a method', () => {
		const [t] = traceSnippets([
			{ code: 'items = [3]\nadd = items.append\nshout = "hi".upper\nn = len' }
		]);
		const last = t!.steps.at(-1)!;
		const get = (name: string) => {
			const v = last.frames[0]!.vars.find((b) => b.name === name)!.value;
			return 'ref' in v ? last.heap.find((o) => o.id === v.ref) : v;
		};
		const items = get('items') as { id: number };
		expect(get('add')).toMatchObject({
			kind: 'method',
			name: 'append',
			self: { ref: items.id },
			function: { repr: 'list.append' }
		});
		expect(get('shout')).toMatchObject({ kind: 'method', self: { repr: "'hi'" } });
		expect(get('n')).toMatchObject({ kind: 'function', name: 'len', builtin: true });
	});

	it('echoes the line input() read into the output', () => {
		expect(ask.steps.map((s) => s.out)).toEqual(['', 'Name? ada\n', 'ADA\n']);
	});

	it('records where an exception is raised, then the error', () => {
		expect(fails.steps.slice(-2).map((s) => [s.event, s.line, s.detail])).toEqual([
			['exception', 2, 'IndexError: list index out of range'],
			['error', 2, 'IndexError: list index out of range']
		]);
		expect(fails.error).toMatchObject({ type: 'IndexError', line: 2 });
	});

	it('stops at the step budget', () => {
		expect(endless).toMatchObject({ truncated: true, error: null });
		expect(endless.steps).toHaveLength(10);
	});

	it('is deterministic: a set of strings iterates in the same order every time', () => {
		const again = traceSnippets([{ code: 's = {"pear", "fig", "kiwi", "plum"}' }])[0]!;
		expect(again).toEqual(setOrder);
	});
});
