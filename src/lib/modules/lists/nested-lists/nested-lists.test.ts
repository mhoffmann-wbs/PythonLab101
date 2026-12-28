import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-throughs, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
type ListObject = HeapObject & { kind: 'list'; items: ({ ref: number } | { repr: string })[] };
const lists = (step: TraceStep) => step.heap.filter((o) => o.kind === 'list') as ListObject[];
const rowIds = (step: TraceStep, id = 1) =>
	(lists(step).find((o) => o.id === id)!.items as { ref: number }[]).map((i) => i.ref);
const reprs = (step: TraceStep, id: number) =>
	(lists(step).find((o) => o.id === id)!.items as { repr: string }[]).map((i) => i.repr);

describe('lists/nested-lists step-throughs', () => {
	const trap = traces.traces.trap.steps as TraceStep[];
	const fixed = traces.traces.fixed.steps as TraceStep[];

	it('trap: three slots point to one row, so only two lists exist', () => {
		expect(trap).toHaveLength(4);
		expect(rowIds(trap[1]!)).toEqual([2, 2, 2]);
		expect(lists(trap[1]!)).toHaveLength(2);
	});

	it('trap: board[0][0] = 1 changes the one row all slots share', () => {
		expect(reprs(trap[1]!, 2)).toEqual(['0', '0', '0']);
		expect(reprs(trap[2]!, 2)).toEqual(['1', '0', '0']);
		expect(rowIds(trap[2]!)).toEqual([2, 2, 2]);
		expect(trap.map((s) => s.out).join('')).toBe('[[1, 0, 0], [1, 0, 0], [1, 0, 0]]\n');
	});

	it('fixed: every round makes a new row and row moves to it', () => {
		expect(fixed).toHaveLength(14);
		const ids = rowIds(fixed.at(-1)!);
		expect(new Set(ids).size).toBe(3);
		expect(lists(fixed.at(-1)!)).toHaveLength(4);
		const rowRef = (i: number) => {
			const v = fixed[i]!.frames[0]!.vars.find((b) => b.name === 'row')!.value;
			return 'ref' in v ? v.ref : null;
		};
		expect(rowRef(3)).toBe(ids[0]);
		expect(rowRef(6)).toBe(ids[1]);
		expect(rowRef(9)).toBe(ids[2]);
		expect(rowRef(13)).toBe(ids[2]);
	});

	it('fixed: board[0][0] = 1 changes only the first row', () => {
		const [a, b, c] = rowIds(fixed.at(-1)!) as [number, number, number];
		const last = fixed.at(-1)!;
		expect(reprs(last, a)).toEqual(['1', '0', '0']);
		expect(reprs(last, b)).toEqual(['0', '0', '0']);
		expect(reprs(last, c)).toEqual(['0', '0', '0']);
		expect(fixed.map((s) => s.out).join('')).toBe('[[1, 0, 0], [0, 0, 0], [0, 0, 0]]\n');
	});
});

describe.skipIf(!hasVenvPython())('lists/nested-lists (Python in .venv)', () => {
	it('seats: indexing, assignment and the nested loop', () => {
		expect(runProgram(examples.seats).stdout).toBe(
			"taken\n['free', 'taken', 'taken']\n4 of 6 seats taken\n"
		);
	});

	it('Predict: all three rows change', () => {
		expect(runProgram(examples.predict).stdout).toBe('[[1, 0, 0], [1, 0, 0], [1, 0, 0]]\n');
	});

	it('fixed: only the first row changes', () => {
		expect(runProgram(examples.fixed).stdout).toBe('[[1, 0, 0], [0, 0, 0], [0, 0, 0]]\n');
	});

	it('TryThis: board[2][1] = 5 shows in every row; separate literal rows do not share', () => {
		const [trace] = traceSnippets([
			{ ...specs.trap, code: specs.trap.code.replace('board[0][0] = 1', 'board[2][1] = 5') }
		]);
		expect(trace!.steps.map((s) => s.out).join('')).toBe('[[0, 5, 0], [0, 5, 0], [0, 5, 0]]\n');
		const own = examples.predict.replace('[[0] * 3] * 3', '[[0, 0, 0], [0, 0, 0], [0, 0, 0]]');
		expect(runProgram(own).stdout).toBe('[[1, 0, 0], [0, 0, 0], [0, 0, 0]]\n');
	});

	it('copy: shallow copy shares the rows, append only changes the copy', () => {
		expect(runProgram(examples.copied).stdout).toBe(
			'[[99, 2], [3, 4]]\n[[99, 2], [3, 4], [5, 6]]\n'
		);
	});

	it('deepcopy: the original keeps its values', () => {
		expect(runProgram(examples.deep).stdout).toBe('[[1, 2], [3, 4]]\n[[99, 2], [3, 4]]\n');
	});

	it('mistakes: index too large, row and column mixed up', () => {
		const s = 'seats = [["a", "b", "c"], ["d", "e", "f"]]\n';
		expect(lastLine(s + 'seats[2][0]')).toBe('IndexError: list index out of range');
		expect(lastLine(s + 'seats[0][3]')).toBe('IndexError: list index out of range');
		expect(lastLine(s + 'seats[0, 1]')).toBe(
			'TypeError: list indices must be integers or slices, not tuple'
		);
	});
});
