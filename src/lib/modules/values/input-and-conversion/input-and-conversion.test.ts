import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks. stdout reads like the panel: the prompt, then the line typed.
const lastLine = (code: string, stdin = '') =>
	runProgram(code, { stdin }).error!.traceback.trimEnd().split('\n').at(-1);

describe('values/input-and-conversion step-through', () => {
	const steps = traces.traces.age.steps as TraceStep[];
	const at = (i: number) =>
		Object.fromEntries(steps[i]!.frames[0]!.vars.map((b) => [b.name, b.value]));

	it("age holds the string '36'; next_year the int 37", () => {
		expect(at(3).age).toEqual({ repr: "'36'", type: 'str' });
		expect(at(3).next_year).toEqual({ repr: '37', type: 'int' });
	});

	it('the output shows the prompts with the answers, then the sentence', () => {
		expect(steps.map((s) => s.out).join('')).toBe(
			'Your name? Ada\nYour age? 36\nAda will be 37 next year\n'
		);
	});
});

describe.skipIf(!hasVenvPython())('values/input-and-conversion (Python in .venv)', () => {
	it('greet: the typed line follows the prompt', () => {
		expect(runProgram(examples.greet, { stdin: 'Ada\n' }).stdout).toBe(
			'What is your name? Ada\nNice to meet you, Ada\n'
		);
	});

	it('Predict: "3" + "4" is 34, int("3") + int("4") is 7', () => {
		expect(runProgram(examples.predict).stdout).toBe('34\n7\n');
	});

	it('the types: str, int, float', () => {
		expect(runProgram('print(type("36"), type(36), type(3.5))').stdout).toBe(
			"<class 'str'> <class 'int'> <class 'float'>\n"
		);
	});

	it('convert: spaces are fine; a float shows a point; str() joins with +', () => {
		expect(runProgram(examples.convert).stdout).toBe('42 42\n3.5 7.0\n42!\n');
	});

	it('TryThis: 1995 → 35; nineteen and 1995.5 fail in int(); float() reads 1995.5', () => {
		expect(runProgram(examples.year, { stdin: '1995\n' }).stdout).toBe(
			'Which year were you born? 1995\nIn 2030 you will turn 35\n'
		);
		expect(lastLine(examples.year, 'nineteen\n')).toBe(
			"ValueError: invalid literal for int() with base 10: 'nineteen'"
		);
		expect(lastLine(examples.year, '1995.5\n')).toBe(
			"ValueError: invalid literal for int() with base 10: '1995.5'"
		);
		expect(
			runProgram(examples.year.replace('int(', 'float('), { stdin: '1995.5\n' }).error
		).toBeNull();
	});

	it('mistakes: str + int, a decimal comma, a prompt without a space', () => {
		expect(lastLine(examples.forgot, '36\n')).toBe(
			'TypeError: can only concatenate str (not "int") to str'
		);
		expect(
			runProgram(examples.forgot.replace('age + 1', 'int(age) + 1'), { stdin: '36\n' }).stdout
		).toBe('Your age? 36\n37\n');
		expect(lastLine('print(float("3,5"))')).toBe(
			"ValueError: could not convert string to float: '3,5'"
		);
		expect(runProgram('print(float("3.5"))').stdout).toBe('3.5\n');
		expect(runProgram('name = input("Your name?")', { stdin: 'Ada\n' }).stdout).toBe(
			'Your name?Ada\n'
		);
	});
});
