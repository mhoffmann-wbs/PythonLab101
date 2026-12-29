import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panel and the Predict.
describe.skipIf(!hasVenvPython())('on-your-computer/installing-python (Python in .venv)', () => {
	it('version panel: the major and minor number are 3 and 14', () => {
		expect(runProgram(examples.version).stdout).toBe('(3, 14)\n');
	});

	it('hello.py prints the greeting', () => {
		expect(runProgram(examples.hello).stdout).toBe('Hello, world!\n');
	});
});
