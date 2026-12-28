import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panel, the Predict, the TryThis tasks
// and the common mistakes.
const last = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('values/literals-and-types (Python in .venv)', () => {
	it('kinds: five types, two lines, both ways of writing a quote, a triple-quoted string', () => {
		expect(runProgram(examples.kinds).stdout).toBe(
			[
				"<class 'int'>",
				"<class 'float'>",
				"<class 'str'>",
				"<class 'bool'>",
				"<class 'NoneType'>",
				'Tea',
				'Coffee',
				'She said "hi"',
				'She said "hi"',
				'Dear Sam,',
				'see you soon!',
				''
			].join('\n')
		);
	});

	it('the line numbers the text names (3, 6, 7, 8, 9-10) match the code', () => {
		const lines = examples.kinds.split('\n');
		expect(lines[2]).toBe('print(type("42"))');
		expect(lines[5]).toBe('print("Tea\\nCoffee")');
		expect(lines[6]).toBe(`print('She said "hi"')`);
		expect(lines[7]).toBe('print("She said \\"hi\\"")');
		expect(lines[8]).toBe('print("""Dear Sam,');
		expect(lines[9]).toBe('see you soon!""")');
	});

	it('Predict: "True" is a str, True is a bool', () => {
		expect(runProgram(examples.predict).stdout).toBe("<class 'str'>\n<class 'bool'>\n");
	});

	it('7 is an int, 7.0 a float, and a float prints its decimal point', () => {
		expect(runSnippet('print(type(7), type(7.0))\nprint(7.0)')).toBe(
			"<class 'int'> <class 'float'>\n7.0\n"
		);
	});

	it('single and double quotes are the same value', () => {
		expect(runSnippet(`print('Tea' == "Tea")`)).toBe('True\n');
	});

	it('TryThis: -5 is an int, 2.0 a float, two backslashes print one', () => {
		expect(runSnippet('print(type(-5))\nprint(type(2.0))\nprint("a\\\\b")')).toBe(
			"<class 'int'>\n<class 'float'>\na\\b\n"
		);
	});

	it('TryThis: 42.0 is a float, "42" a str', () => {
		expect(runSnippet('print(type(42.0), type("42"))')).toBe("<class 'float'> <class 'str'>\n");
	});

	it("mistakes: missing quotes, true, a quote inside the same quotes, \\' as the fix", () => {
		expect(last('print(Hello)')).toBe("NameError: name 'Hello' is not defined");
		expect(last('x = true')).toBe("NameError: name 'true' is not defined. Did you mean: 'True'?");
		expect(last(examples.quotes)).toBe(
			'SyntaxError: unterminated string literal (detected at line 1)'
		);
		expect(runSnippet(`print("It's")\nprint('It\\'s')`)).toBe("It's\nIt's\n");
	});
});
