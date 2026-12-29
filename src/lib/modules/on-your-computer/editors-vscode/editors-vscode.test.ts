import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panel and the Predict.
describe.skipIf(!hasVenvPython())('on-your-computer/editors-vscode (Python in .venv)', () => {
	it('total panel and Predict: the sum of 3, 4 and 5 is 12', () => {
		expect(runProgram(examples.total).stdout).toBe('12\n');
	});

	it('TryThis: after the first pass of the loop, total is 3', () => {
		const code = examples.total.split('\n');
		code.splice(3, 0, '    print(total)');
		expect(runProgram(code.join('\n')).stdout).toBe('3\n7\n12\n12\n');
	});
});
