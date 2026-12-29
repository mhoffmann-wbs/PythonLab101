import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import { describeStep } from '#lib/viz/steps.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
const account = examples.account;

describe('objects/classes-init step-through', () => {
	const steps = traces.traces.account.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const instance = (i: number, id: number | null) =>
		steps[i]!.heap.find((o) => o.id === id) as HeapObject & { kind: 'instance' };
	const attrs = (i: number, id: number | null) =>
		Object.fromEntries(
			instance(i, id).attrs.map((a) => [a.name, 'repr' in a.value ? a.value.repr : '#'])
		);

	it('has 17 steps; the same code as the panel', () => {
		expect(steps).toHaveLength(17);
		expect(specs.account.code).toBe(account);
	});

	it('the class statement is one step; Account is a class with two functions', () => {
		expect(steps[1]!.line).toBe(10);
		expect(steps.every((s) => s.frames.every((f) => f.name !== 'Account'))).toBe(true);
		const cls = steps[1]!.heap.find((o) => o.id === ref(1, 'Account'))!;
		expect(cls.kind).toBe('class');
		expect(steps[1]!.heap.filter((o) => o.kind === 'function')).toHaveLength(2);
	});

	it('the call makes an object, __init__ gets a frame with self pointing to it', () => {
		expect(steps[2]!.frames.map((f) => f.name)).toEqual(['Global', '__init__']);
		const self = steps[2]!.frames[1]!.vars.find((b) => b.name === 'self')!.value;
		expect('ref' in self && instance(2, self.ref).kind).toBe('instance');
		expect(attrs(2, 'ref' in self ? self.ref : null)).toEqual({});
		expect(attrs(3, 4)).toEqual({ owner: "'Ada'" });
		expect(attrs(4, 4)).toEqual({ owner: "'Ada'", balance: '50' });
		expect(steps[4]!.event).toBe('return');
		expect(steps[5]!.frames.map((f) => f.name)).toEqual(['Global']);
		expect(ref(5, 'ada')).toBe(4);
	});

	it('two instances with their own attributes; deposit changes only Ada', () => {
		expect(ref(9, 'bob')).toBe(5);
		expect(attrs(10, 4)).toEqual({ owner: "'Ada'", balance: '50' });
		const self = steps[10]!.frames[1]!.vars.find((b) => b.name === 'self')!.value;
		expect('ref' in self && self.ref).toBe(ref(10, 'ada'));
		expect(steps[10]!.frames[1]!.vars.find((b) => b.name === 'amount')!.value).toMatchObject({
			repr: '20'
		});
		expect(attrs(11, 4).balance).toBe('70');
		expect(attrs(11, 5).balance).toBe('10');
		expect(attrs(14, 5).balance).toBe('15');
		expect(steps.map((s) => s.out).join('')).toBe('70 15\n');
	});

	it.skipIf(!hasVenvPython())('the step sentences the text describes', () => {
		const [obj] = traceSnippets([specs.account]);
		const text = (i: number) => describeStep(obj!, i, 'en');
		expect(text(1)[0]).toBe('`Account` now points to a new class.');
		expect(text(2)[0]).toBe(
			'A new Account object is made, and `__init__()` is called to set it up: `self` points to it.'
		);
		expect(text(3)[0]).toBe("`self.owner` is now `'Ada'`.");
		expect(text(4)).toContain('`__init__()` returns `None`; its frame goes away.');
		expect(text(5)[0]).toBe('`ada` now points to an Account object.');
		expect(text(10)[0]).toBe(
			'`ada.deposit()` is called: a new frame holds its names, and `self` points to the same Account object as `ada`.'
		);
	});
});

describe.skipIf(!hasVenvPython())('objects/classes-init (Python in .venv)', () => {
	it('account: 70 15', () => {
		expect(runProgram(account).stdout).toBe('70 15\n');
	});

	it('inspect: the type, the default printout (address varies), both call forms', () => {
		const lines = runProgram(examples.inspect).stdout.split('\n');
		expect(lines[0]).toBe("<class '__main__.Account'>");
		expect(lines[1]).toMatch(/^<__main__\.Account object at 0x[0-9a-f]+>$/);
		expect(lines[2]).toBe('Ada');
		expect(lines[3]).toBe('60');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('2 1\n');
	});

	it('TryThis: third account; owner changes; the explicit call form', () => {
		const third = account.replace(
			'print(',
			'cy = Account("Cy", 0)\ncy.deposit(3)\nprint(cy.balance)\nprint('
		);
		expect(runProgram(third).stdout).toBe('3\n70 15\n');
		const owners =
			account + '\nprint(bob.owner)\nada.owner = "Ada L."\nprint(ada.owner, bob.owner)';
		expect(runProgram(owners).stdout).toBe('70 15\nBob\nAda L. Bob\n');
		const explicit = account.replace('ada.deposit(20)', 'Account.deposit(ada, 20)');
		expect(runProgram(explicit).stdout).toBe('70 15\n');
	});

	it('mistakes: the exact error messages', () => {
		expect(lastLine(account.replace('deposit(self, amount)', 'deposit(amount)'))).toBe(
			'TypeError: Account.deposit() takes 1 positional argument but 2 were given'
		);
		const lost = account.replace('self.balance = balance', 'balance = balance');
		expect(lastLine(lost.replace('ada.deposit(20)\nbob.deposit(5)', 'print(ada.balance)'))).toBe(
			"AttributeError: 'Account' object has no attribute 'balance'"
		);
		expect(lastLine(account.replace('self.balance += amount', 'print(balance)'))).toBe(
			"NameError: name 'balance' is not defined. Did you mean: 'self.balance'?"
		);
		expect(lastLine(account.replace('Account("Ada", 50)', 'Account("Ada")'))).toBe(
			"TypeError: Account.__init__() missing 1 required positional argument: 'balance'"
		);
	});
});
