import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the REPL transcript, the Python panel, the Predict
// and the common mistakes.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('start/interpreter-and-repl', () => {
	it('the REPL transcript: values typed alone are echoed, strings with quotes', () => {
		// python -i writes the prompts to stderr; the echoes and print output go to stdout.
		const stdout = execFileSync(resolve('.venv/bin/python'), ['-i'], {
			input: '3 + 4\nprint("hi")\n20 * 3\n"tea"\n',
			encoding: 'utf8',
			stdio: ['pipe', 'pipe', 'ignore']
		});
		expect(stdout).toBe("7\nhi\n60\n'tea'\n");
	});

	it('the transcript in the text is the REPL example', () => {
		expect(examples.repl.split('\n')).toEqual(['3 + 4', 'print("hi")', '20 * 3', '"tea"']);
	});

	it('script: a bare expression prints nothing; only the print shows 7', () => {
		expect(runProgram('3 + 4').stdout).toBe('');
		expect(runProgram('3 + 4').error).toBeNull();
		expect(runProgram(examples.bare).stdout).toBe('7\n');
	});

	it('the sandbox (a cell with a scope) echoes a bare expression like the REPL', () => {
		expect(runProgram('3 + 4', { scope: 's', display: true }).stdout).toBe('7\n');
	});

	it('Predict: the bare 2 * 5 shows nothing', () => {
		expect(runProgram(examples.predict).stdout).toBe('a\nb\n');
	});

	it('TryThis: with print around the first line the output is 7 twice', () => {
		expect(runProgram('print(3 + 4)\nprint(3 + 4)').stdout).toBe('7\n7\n');
	});

	it('mistake: >>> at the start of a script line is a SyntaxError', () => {
		expect(runProgram('>>> print("hi")').error?.type).toBe('SyntaxError');
		expect(lastLine('>>> print("hi")')).toBe('SyntaxError: invalid syntax');
	});
});
