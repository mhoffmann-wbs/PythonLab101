import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis
// tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
const out = (code: string, stdin?: string) => runProgram(code, { stdin }).stdout;

describe.skipIf(!hasVenvPython())('text/text-checks (Python in .venv)', () => {
	it('checks: the output the text states', () => {
		expect(out(examples.checks)).toBe(
			'True False\nTrue False\nTrue True True\nTrue False False False\n'
		);
	});

	it('validate: digits are converted, everything else is refused', () => {
		const prompt = 'How many cups? ';
		expect(out(examples.validate, '4\n')).toBe(`${prompt}4\nTotal: 10.0\n`);
		expect(out(examples.validate, '-5\n')).toBe(`${prompt}-5\nDigits only, please, not '-5'\n`);
		expect(out(examples.validate, '3.5\n')).toBe(`${prompt}3.5\nDigits only, please, not '3.5'\n`);
		expect(out(examples.validate, '\n')).toBe(`${prompt}\nDigits only, please, not ''\n`);
	});

	it('TryThis: forty is refused', () => {
		expect(out(examples.validate, 'forty\n')).toBe(
			"How many cups? forty\nDigits only, please, not 'forty'\n"
		);
	});

	it('compare: the output the text states', () => {
		expect(out(examples.compare)).toBe('False\nTrue\nTrue\nTrue\nFalse\n');
	});

	it('codes: the output the text states, and the codes the text names', () => {
		expect(out(examples.codes)).toBe('65 97 48\na B\n233 8364\nb\n');
		expect(out('print(ord("B"), ord("b"), chr(65))')).toBe('66 98 A\n');
	});

	it('shift: wraps around, keeps the space; 13 gives mroen png', () => {
		expect(out(examples.shift)).toBe('cheud fdw\n');
		expect(out(examples.shift.replace('+ 3)', '+ 13)'))).toBe('mroen png\n');
	});

	it('Predict output', () => {
		expect(out(examples.predict)).toBe('True\nFalse\nFalse\nTrue\n');
	});

	it('mistakes: int of a word, empty text, missing brackets', () => {
		expect(lastLine('int("four")')).toBe(
			"ValueError: invalid literal for int() with base 10: 'four'"
		);
		expect(lastLine('int("")')).toBe("ValueError: invalid literal for int() with base 10: ''");
		expect(out('print("Yes" == "yes", "Yes".lower() == "yes")')).toBe('False True\n');
		expect(out('print("-5".isdigit(), "3.5".isdigit(), "".isdigit())')).toBe('False False False\n');
		expect(out('answer = "no"\nif answer.isdigit:\n    print("always")')).toBe('always\n');
	});
});
