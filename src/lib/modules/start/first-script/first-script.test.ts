import { describe, expect, it } from 'vitest';
import { hasVenvPython, runFailing, runSnippet } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the output of the Python panels and the TryThis tasks.
describe.skipIf(!hasVenvPython())('start/first-script', () => {
	it('prints two lines of text and 42; the comment prints nothing', () => {
		expect(runSnippet(examples.hello)).toBe('Hello!\nPython runs one line after the other.\n42\n');
	});

	it('TryThis: in quotes the sum is printed as text', () => {
		expect(runSnippet('print("7 * 6")')).toBe('7 * 6\n');
	});

	it('TryThis: a missing closing parenthesis is a SyntaxError before anything runs', () => {
		const { stdout, stderr } = runFailing(
			examples.hello.replace('print("Hello!")', 'print("Hello!"')
		);
		expect(stdout).toBe('');
		expect(stderr).toContain('SyntaxError');
	});

	it('several values: one line with spaces, 3 + 0.5 is 3.5, print() is an empty line', () => {
		expect(runSnippet(examples.several)).toBe(
			'Tea with milk\nPrice: 3.5 euros\n\nThe line above is empty.\n'
		);
	});
});
