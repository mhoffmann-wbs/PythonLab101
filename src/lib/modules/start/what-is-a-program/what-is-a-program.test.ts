import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panel, the Predict, the TryThis tasks
// and the common mistakes.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('start/what-is-a-program', () => {
	it('prints 10080 minutes in a week and 86400 seconds in a day', () => {
		expect(runProgram(examples.time).stdout).toBe(
			'Minutes in a week: 10080\nSeconds in a day: 86400\n'
		);
	});

	it('Predict: a calculation outside quotes is worked out, inside quotes it is text', () => {
		expect(runProgram(examples.predict).stdout).toBe('5 + 5 = 10\n5 + 5\n');
	});

	it('TryThis: two weeks have 20160 minutes; a week has 168 hours', () => {
		expect(runSnippet(examples.time.replace('7 *', '14 *'))).toContain('Minutes in a week: 20160');
		expect(runSnippet('print(7 * 24)')).toBe('168\n');
	});

	it('mistake: Print is not print, and Python suggests print', () => {
		expect(lastLine('Print("Hi")')).toBe(
			"NameError: name 'Print' is not defined. Did you mean: 'print'?"
		);
	});
});
