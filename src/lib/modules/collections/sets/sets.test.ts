import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet, traceSnippets } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('collections/sets step-through', () => {
	const steps = traces.traces.tickets.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const items = (i: number, name: string) =>
		(
			steps[i]!.heap.find((o) => o.id === ref(i, name)) as HeapObject & {
				items: { repr: string }[];
			}
		).items.map((x) => x.repr);

	it('has 10 steps', () => {
		expect(steps).toHaveLength(10);
	});

	it('duplicates are dropped', () => {
		expect(items(2, 'monday')).toEqual(['1', '2', '3']);
		expect(items(2, 'tuesday')).toEqual(['3', '4']);
	});

	it('union and intersection are new sets', () => {
		expect(items(3, 'both')).toEqual(['1', '2', '3', '4']);
		expect(items(4, 'common')).toEqual(['3']);
		const ids = new Set(['monday', 'tuesday', 'both', 'common'].map((n) => ref(4, n)));
		expect(ids.size).toBe(4);
		expect(items(4, 'monday')).toEqual(['1', '2', '3']);
		expect(items(4, 'tuesday')).toEqual(['3', '4']);
	});

	it('add(2) changes nothing, discard(1) changes monday', () => {
		expect(items(5, 'monday')).toEqual(['1', '2', '3']);
		expect(items(6, 'monday')).toEqual(['2', '3']);
		expect(ref(6, 'monday')).toBe(ref(5, 'monday'));
	});

	it('both and common stay as made', () => {
		expect(items(9, 'both')).toEqual(['1', '2', '3', '4']);
		expect(items(9, 'common')).toEqual(['3']);
	});

	it('prints what the text says', () => {
		expect(steps.map((s) => s.out).join('')).toBe('{1, 2, 3, 4}\n{3}\n{2, 3}\n');
	});
});

describe.skipIf(!hasVenvPython())('collections/sets (Python in .venv)', () => {
	it('basics', () => {
		expect(runProgram(examples.basics).stdout).toBe(
			"{1, 2, 3}\n3\n{1, 2, 3, 5}\n{1, 2, 5}\nTrue\nset()\n<class 'dict'>\n"
		);
	});

	it('guests', () => {
		expect(runProgram(examples.guests).stdout).toBe(
			"['Ada', 'Ben', 'Cleo', 'Dan']\n['Ada', 'Cleo']\n['Ben']\n['Dan']\n3\n"
		);
	});

	it('Predict', () => {
		expect(runProgram(examples.predict).stdout).toBe('{2, 3}\n{1}\n{1, 2, 3, 4}\n');
	});

	it('trace code output', () => {
		expect(runProgram(specs.tickets.code).stdout).toBe('{1, 2, 3, 4}\n{3}\n{2, 3}\n');
	});

	it('TryThis: remove(9) is a KeyError, discard(9) is fine', () => {
		const code = examples.basics.replace('unique.remove(3)', 'unique.remove(9)');
		expect(lastLine(code)).toBe('KeyError: 9');
	});

	it('TryThis: add(7) in the step-through', () => {
		const [trace] = traceSnippets([
			{ ...specs.tickets, code: specs.tickets.code.replace('monday.add(2)', 'monday.add(7)') }
		]);
		expect(trace!.steps.map((s) => s.out).join('')).toBe('{1, 2, 3, 4}\n{3}\n{2, 3, 7}\n');
	});

	it('mistakes', () => {
		expect(runSnippet('print(type({}))')).toBe("<class 'dict'>\n");
		expect(lastLine('s = {1, 2}\nprint(s[0])')).toBe(
			"TypeError: 'set' object is not subscriptable"
		);
		expect(runSnippet('print(sorted(set("hello")), {"hello"})')).toBe(
			"['e', 'h', 'l', 'o'] {'hello'}\n"
		);
		expect(lastLine('s = {1}\ns.remove(2)')).toBe('KeyError: 2');
	});

	it('lists are not hashable', () => {
		const err = "TypeError: cannot use 'list' as a set element (unhashable type: 'list')";
		expect(lastLine('s = {[1, 2]}')).toBe(err);
		expect(lastLine('s = set()\ns.add([1, 2])')).toBe(err);
	});
});
