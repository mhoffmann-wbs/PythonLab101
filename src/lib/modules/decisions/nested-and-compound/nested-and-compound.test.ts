import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
describe('decisions/nested-and-compound step-through', () => {
	const steps = traces.traces.nested.steps as TraceStep[];

	it('the ▶ visits lines 1, 2, 3, 4, 7: outer True, inner False, inner else block', () => {
		const lines = steps.filter((s) => s.event === 'line').map((s) => s.line);
		expect(lines).toEqual([1, 2, 3, 4, 7]);
	});

	it('prints Show your ID', () => {
		expect(steps.map((s) => s.out).join('')).toBe('Show your ID\n');
	});
});

describe.skipIf(!hasVenvPython())('decisions/nested-and-compound (Python in .venv)', () => {
	it('combined: 20 without ID gives Not today', () => {
		expect(runProgram(examples.combined).stdout).toBe('Not today\n');
	});

	it('nested and combined agree for every case', () => {
		for (const age of [15, 20])
			for (const id of ['True', 'False']) {
				const set = (c: string) =>
					c.replace('age = 20', `age = ${age}`).replace('has_id = False', `has_id = ${id}`);
				const nested = runProgram(set(examples.nested)).stdout;
				const combined = runProgram(set(examples.combined)).stdout;
				expect(combined === 'Welcome\n').toBe(nested === 'Welcome\n');
			}
	});

	it('logic: the order not, and, or', () => {
		expect(runProgram(examples.logic).stdout).toBe(
			'False\nTrue\nFalse\nTrue\nFalse\nFalse\nTrue\n'
		);
	});

	it('Predict: True, False, False', () => {
		expect(runProgram(examples.predict).stdout).toBe('True\nFalse\nFalse\n');
	});

	it('truthy: 0 and "" are falsy; name or "guest" falls back', () => {
		expect(runProgram(examples.truthy).stdout).toBe('False True False True\nguest\n');
		expect(runProgram('print(bool(0.0), bool(None))').stdout).toBe('False False\n');
	});

	it('short circuit: the first line never divides, the second raises', () => {
		const r = runProgram(examples.shortCircuit);
		expect(r.stdout).toBe('False\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			'ZeroDivisionError: division by zero'
		);
	});

	it('TryThis: has_id = True welcomes; age = 15 is Too young whatever the ID', () => {
		const run = (age: number, id: string) =>
			runProgram(
				examples.nested
					.replace('age = 20', `age = ${age}`)
					.replace('has_id = False', `has_id = ${id}`)
			).stdout;
		expect(run(20, 'True')).toBe('Welcome\n');
		expect(run(15, 'False')).toBe('Too young\n');
		expect(run(15, 'True')).toBe('Too young\n');
	});

	it('mistakes: x == 1 or 2 is always truthy; the weekend rule needs and', () => {
		expect(runProgram('x = 5\nprint(x == 1 or 2)').stdout).toBe('2\n');
		expect(runProgram('x = 5\nprint(bool(x == 1 or 2))').stdout).toBe('True\n');
		const day = (op: string) =>
			runProgram(`day = "Sat"\nprint(day != "Sat" ${op} day != "Sun")`).stdout;
		expect(day('and')).toBe('False\n');
		expect(day('or')).toBe('True\n');
	});
});
