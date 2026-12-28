import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panel, the Predict and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('start/algorithm-recipe', () => {
	it('bill: tip 7.0, total 77.0, 19.25 each (division gives a decimal number)', () => {
		expect(runProgram(examples.bill).stdout).toBe(
			'Tip: 7.0\nTotal: 77.0\nEach person pays 19.25\n'
		);
	});

	it('Predict: 90 / 60 is 1.5', () => {
		expect(runProgram(examples.predict).stdout).toBe('1.5 hours\n');
	});

	it('TryThis: five people pay 15.4 each', () => {
		const code = examples.bill.replace('people = 4', 'people = 5');
		expect(runProgram(code).stdout).toContain('Each person pays 15.4\n');
	});

	it('TryThis: a fifth as the tip changes step 2 (tip 14.0, total 84.0)', () => {
		const code = examples.bill.replace('subtotal / 10', 'subtotal / 5');
		expect(runProgram(code).stdout).toBe('Tip: 14.0\nTotal: 84.0\nEach person pays 21.0\n');
	});

	it('TryThis: the tip line below the total line is a NameError', () => {
		const code = examples.bill
			.replace('tip = subtotal / 10\n', '')
			.replace('total = subtotal + tip\n', 'total = subtotal + tip\ntip = subtotal / 10\n');
		expect(lastLine(code)).toBe("NameError: name 'tip' is not defined. Did you mean: 'zip'?");
	});
});
