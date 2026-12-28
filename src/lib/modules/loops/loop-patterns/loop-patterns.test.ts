import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const val = (s: TraceStep, name: string) => {
	const v = s.frames[0]!.vars.find((b) => b.name === name)?.value;
	return v && 'repr' in v ? v.repr : undefined;
};

describe('loops/loop-patterns step-through', () => {
	const steps = traces.traces.table.steps as TraceStep[];

	it('the output is one number per inner round and a line break per outer round', () => {
		expect(steps.map((s) => s.out).join('')).toBe('1 2 3 \n2 4 6 \n');
	});

	it('row stays 1 while col runs 1, 2, 3; print() comes after the inner loop', () => {
		const body = steps.filter((s) => s.event === 'line' && s.line === 3);
		expect(body.map((s) => [val(s, 'row'), val(s, 'col')])).toEqual([
			['1', '1'],
			['1', '2'],
			['1', '3'],
			['2', '1'],
			['2', '2'],
			['2', '3']
		]);
		const lines = steps.filter((s) => s.event === 'line').map((s) => s.line);
		expect(lines.slice(7, 12)).toEqual([2, 4, 1, 2, 3]);
	});

	it('col still holds 3 when the outer loop starts its second round', () => {
		const second = steps.findIndex(
			(s) => s.event === 'line' && s.line === 2 && val(s, 'row') === '2'
		);
		expect(val(steps[second]!, 'col')).toBe('3');
	});
});

describe.skipIf(!hasVenvPython())('loops/loop-patterns (Python in .venv)', () => {
	it('ticket: sum 22, 3 even digits, biggest 8', () => {
		expect(runProgram(examples.ticket).stdout).toBe('Sum: 22 even digits: 3 biggest: 8\n');
	});

	it('TryThis: "90417" gives 21, 2, 9; odds + evens is the number of digits', () => {
		expect(runProgram(examples.ticket.replace('48271', '90417')).stdout).toBe(
			'Sum: 21 even digits: 2 biggest: 9\n'
		);
		const code = examples.ticket
			.replace('evens = 0', 'evens = 0\nodds = 0')
			.replace(
				'        evens = evens + 1',
				'        evens = evens + 1\n    else:\n        odds = odds + 1'
			)
			.replace('print("Sum:"', 'print(evens + odds, odds)\nprint("Sum:"');
		expect(runProgram(code).stdout.split('\n')[0]).toBe('5 2');
	});

	it('table: three lines, each ending with the space', () => {
		expect(runProgram(examples.table).stdout).toBe('1 2 3 \n2 4 6 \n3 6 9 \n');
	});

	it('Predict: xxx| twice', () => {
		expect(runProgram(examples.predict).stdout).toBe('xxx|\nxxx|\n');
	});

	it('TryThis: 4 by 4; without print() one line; end=", "', () => {
		expect(runProgram(examples.table.replaceAll('range(1, 4)', 'range(1, 5)')).stdout).toBe(
			'1 2 3 4 \n2 4 6 8 \n3 6 9 12 \n4 8 12 16 \n'
		);
		expect(runProgram(examples.table.replace('    print()', '')).stdout).toBe('1 2 3 2 4 6 3 6 9 ');
		expect(runProgram(examples.table.replace('end=" "', 'end=", "')).stdout).toBe(
			'1, 2, 3, \n2, 4, 6, \n3, 6, 9, \n'
		);
	});

	it('mistake: total = 0 inside the loop leaves only the last digit', () => {
		expect(runProgram(examples.resetTotal).stdout).toBe('1\n');
	});

	it('mistake: biggest = 0 stays 0 for negative numbers', () => {
		const code =
			'biggest = 0\nfor n in range(-3, 0):\n    if n > biggest:\n        biggest = n\nprint(biggest)';
		expect(runProgram(code).stdout).toBe('0\n');
	});
});
