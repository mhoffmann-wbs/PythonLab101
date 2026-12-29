import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the scripts and the Python panel.
const withArgs = (args: string[], code: string) =>
	runProgram(`import sys\nsys.argv = ${JSON.stringify(args)}\n${code}`);

describe.skipIf(!hasVenvPython())('on-your-computer/scripts-and-repl (Python in .venv)', () => {
	it('hello.py prints the greeting', () => {
		expect(runProgram(examples.hello).stdout).toBe('Hello, world!\n');
	});

	it('argv panel and Predict: a list with the file name, length 1', () => {
		expect(runProgram(examples.argv).stdout).toBe("['main.py']\n1\n");
	});

	it('greet.py Ada prints Hello, Ada', () => {
		expect(withArgs(['greet.py', 'Ada'], examples.greet).stdout).toBe('Hello, Ada\n');
	});

	it('greet.py with several words: only the first is used, quotes keep them together', () => {
		expect(withArgs(['greet.py', 'Ada', 'Lovelace'], examples.greet).stdout).toBe('Hello, Ada\n');
		expect(withArgs(['greet.py', 'Ada Lovelace'], examples.greet).stdout).toBe(
			'Hello, Ada Lovelace\n'
		);
	});

	it('mistake: greet.py without an argument is an IndexError', () => {
		const error = withArgs(['greet.py'], examples.greet).error!;
		expect(error.traceback.trimEnd().split('\n').at(-1)).toBe(
			'IndexError: list index out of range'
		);
	});

	it('argv items are always text', () => {
		expect(withArgs(['add.py', '2', '3'], 'print(sys.argv[1] + sys.argv[2])').stdout).toBe('23\n');
	});

	it('mistake: python typed into Python is a SyntaxError', () => {
		expect(runProgram('python hello.py').error!.traceback).toContain('SyntaxError');
	});
});
