import { describe, expect, it } from 'vitest';
import { hasVenvPython, runPrograms, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the notebook cells, the Predict and the TryThis tasks.
const cell = (code: string, fresh = false) => ({ code, scope: 'notebook', fresh, display: true });

describe.skipIf(!hasVenvPython())('on-your-computer/jupyter (Python in .venv)', () => {
	it('cells in order: nothing, 4, 16', () => {
		const [a, b, c] = runPrograms([
			cell(examples.cell1, true),
			cell(examples.cell2),
			cell(examples.cell3)
		]);
		expect(a).toMatchObject({ stdout: '', error: null });
		expect(b).toMatchObject({ stdout: '4\n', error: null });
		expect(c).toMatchObject({ stdout: '16\n', error: null });
	});

	it('cell two run twice shows 5, then cell three shows 26', () => {
		const out = runPrograms([
			cell(examples.cell1, true),
			cell(examples.cell2),
			cell(examples.cell2),
			cell(examples.cell3)
		]).map((r) => r.stdout);
		expect(out).toEqual(['', '4\n', '5\n', '26\n']);
	});

	it('TryThis: cell one again resets the list, cell two shows 4 again', () => {
		const out = runPrograms([
			cell(examples.cell1, true),
			cell(examples.cell2),
			cell(examples.cell2),
			cell(examples.cell1),
			cell(examples.cell2)
		]).map((r) => r.stdout);
		expect(out.at(-1)).toBe('4\n');
	});

	it('a skipped cell: cell three first is a NameError', () => {
		const r = runPrograms([cell(examples.cell3, true)])[0]!;
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			"NameError: name 'scores' is not defined"
		);
	});

	it('Predict: the cells as one program print 5', () => {
		expect(runProgram(examples.predict).stdout).toBe('5\n');
	});
});
