import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import { describeStep } from '#lib/viz/steps.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.

describe('functional/generators step-through', () => {
	const steps = traces.traces.countdown.steps as TraceStep[];
	const gen = (i: number) =>
		steps[i]!.heap.find((o) => o.kind === 'generator') as HeapObject & { kind: 'generator' };
	const names = (i: number) => steps[i]!.frames.map((f) => f.name);

	it('the same code as the panel, under 200 steps', () => {
		expect(specs.countdown.code).toBe(examples.countdown);
		expect(steps).toHaveLength(22);
	});

	it('the call makes a generator that is not started; no countdown frame yet', () => {
		expect(gen(2).state).toBe('created');
		expect(names(2)).toEqual(['Global']);
		expect(steps.slice(0, 3).every((s) => s.frames.every((f) => f.name !== 'countdown'))).toBe(
			true
		);
	});

	it('the first next starts the frame; the yield hands out 3 and the generator keeps n', () => {
		expect(names(3)).toEqual(['Global', 'countdown']);
		expect(steps[3]!.frames[1]!.vars[0]).toMatchObject({ name: 'n', value: { repr: '3' } });
		expect(steps[5]!.event).toBe('yield');
		expect(steps[5]!.retval).toMatchObject({ repr: '3' });
		expect(names(6)).toEqual(['Global']);
		expect(gen(6).state).toBe('suspended');
		expect(gen(6).locals[0]).toMatchObject({ name: 'n', value: { repr: '3' } });
		expect(steps[6]!.out).toBe('3\n');
	});

	it('the same frame comes back; the yields hand out 3, 2, 1', () => {
		expect(steps[7]!.frames[1]!.id).toBe(steps[3]!.frames[1]!.id);
		expect(steps[8]!.frames[1]!.vars[0]).toMatchObject({ value: { repr: '2' } });
		const yields = steps
			.filter((s) => s.event === 'yield')
			.map((s) => (s.retval as { repr: string }).repr);
		expect(yields).toEqual(['3', '2', '1']);
		expect(steps[11]!.out).toBe('2\n');
	});

	it('the for loop gets 1 and the generator ends as finished', () => {
		expect(steps[16]!.frames[0]!.vars.find((b) => b.name === 'rest')!.value).toMatchObject({
			repr: '1'
		});
		expect(steps[20]!.event).toBe('return');
		expect(gen(21).state).toBe('closed');
		expect(steps.map((s) => s.out).join('')).toBe('3\n2\n1\n');
	});

	it.skipIf(!hasVenvPython())('the step sentences the text describes', () => {
		const [obj] = traceSnippets([specs.countdown]);
		const text = (i: number) => describeStep(obj!, i, 'en').join(' ');
		expect(text(2)).toContain('`g` now points to a new generator.');
		expect(text(3)).toContain('`countdown` starts running: its frame holds its names.');
		expect(text(5)).toContain('`countdown` hands out `3` and pauses.');
		expect(text(7)).toContain('`countdown` resumes where it paused.');
		expect(text(20)).toContain(
			'`countdown` has no more values: it is finished, and its frame goes away.'
		);
	});
});

describe.skipIf(!hasVenvPython())('functional/generators (Python in .venv)', () => {
	it('countdown prints 3, 2, 1', () => {
		expect(runProgram(examples.countdown).stdout).toBe('3\n2\n1\n');
	});

	it('finished: default, used up, then StopIteration', () => {
		const r = runProgram(examples.finished);
		expect(r.stdout).toBe('2\n1\ndone\n[]\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe('StopIteration');
	});

	it('endless: break and islice', () => {
		expect(runProgram(examples.endless).stdout).toBe("id-1\nid-2\nid-3\n['id-1', 'id-2']\n");
	});

	it('expression: next, then sum of the rest, a fresh one, an empty one', () => {
		expect(runProgram(examples.expression).stdout).toBe('1\n29\n30\n0\n');
	});

	it('Predict: the call runs nothing', () => {
		expect(runProgram(examples.predict).stdout).toBe('made\nstart\na\n');
	});

	it('TryThis: second next; countdown(0) is empty', () => {
		const more = examples.predict + '\nprint(next(g))\nprint(next(g))';
		expect(runProgram(more).stdout).toBe('made\nstart\na\nmiddle\nb\n');
		const zero = examples.countdown.split('\n\n\ng = ')[0] + '\n\n\nprint(list(countdown(0)))';
		expect(runProgram(zero).stdout).toBe('[]\n');
	});

	it('mistake: print(g) shows an address, not the values', () => {
		const out = runProgram(
			examples.countdown.split('\n\n\ng = ')[0] + '\n\n\nprint(countdown(3))'
		).stdout;
		expect(out).toMatch(/^<generator object countdown at 0x[0-9a-f]+>\n$/);
	});
});
