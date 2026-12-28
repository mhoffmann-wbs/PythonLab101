import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis
// tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('functions/why-functions (Python in .venv)', () => {
	it('list: the separator prints twice, between the parts', () => {
		expect(runProgram(examples.list).stdout).toBe(
			'Shopping list\n--------\nmilk\nbread\n--------\n2 items\n'
		);
	});

	it('Predict: Start, then Hello! twice', () => {
		expect(runProgram(examples.predict).stdout).toBe('Start\nHello!\nHello!\n');
	});

	it('defining runs nothing: without the calls the separators are missing', () => {
		const code = examples.list.replace(/^separator\(\)\n/gm, '');
		expect(runProgram(code).stdout).toBe('Shopping list\nmilk\nbread\n2 items\n');
	});

	it('TryThis: a third call prints a third separator', () => {
		const out = runProgram(examples.list + '\nseparator()').stdout;
		expect(out.split('--------').length - 1).toBe(3);
	});

	it('mistakes: no parentheses runs nothing; call before def; no indentation', () => {
		expect(runProgram('def hello():\n    print("hi")\n\nhello').stdout).toBe('');
		expect(lastLine('greet()\n\ndef greet():\n    print("hi")')).toBe(
			"NameError: name 'greet' is not defined"
		);
		expect(lastLine('def hello():\nprint("hi")')).toBe(
			'IndentationError: expected an indented block after function definition on line 1'
		);
	});
});
