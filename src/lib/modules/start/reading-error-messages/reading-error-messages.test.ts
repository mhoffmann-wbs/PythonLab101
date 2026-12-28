import { describe, expect, it } from 'vitest';
import { explainError } from '#lib/python/explain.ts';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the tracebacks, the explanation boxes, the Predict
// and the TryThis tasks. Tracebacks are what the panel shows (harness.py trims them).
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('start/reading-error-messages', () => {
	it('runtime error: two lines printed, then the exact traceback; Done is never printed', () => {
		const r = runProgram(examples.runtime);
		expect(r.stdout).toBe('Item: tea\n');
		expect(r.error!.type).toBe('NameError');
		expect(r.error!.line).toBe(4);
		expect(r.error!.traceback).toBe(
			[
				'Traceback (most recent call last):',
				'  File "main.py", line 4, in <module>',
				'    print("Cost:", price * quantity)',
				'                           ^^^^^^^^',
				"NameError: name 'quantity' is not defined",
				''
			].join('\n')
		);
	});

	it('Predict: one is printed before the ZeroDivisionError, two is not', () => {
		const r = runProgram(examples.predict);
		expect(r.stdout).toBe('one\n');
		expect(r.error!.type).toBe('ZeroDivisionError');
	});

	it('syntax error: nothing printed, no Traceback heading, one ^', () => {
		const r = runProgram(examples.syntax);
		expect(r.stdout).toBe('');
		expect(r.error!.type).toBe('SyntaxError');
		expect(r.error!.traceback).toBe(
			[
				'  File "main.py", line 2',
				'    print("Total:", 3 +)',
				'                       ^',
				'SyntaxError: invalid syntax',
				''
			].join('\n')
		);
	});

	it('TypeError and ZeroDivisionError last lines; the comma fix works', () => {
		expect(lastLine('print("Age: " + 30)')).toBe(
			'TypeError: can only concatenate str (not "int") to str'
		);
		expect(lastLine('print(10 / 0)')).toBe('ZeroDivisionError: division by zero');
		expect(runProgram('print("Age:", 30)').stdout).toBe('Age: 30\n');
	});

	it('TryThis: quantity = 1 prints all three lines; removing the + fixes the syntax error', () => {
		expect(runProgram(examples.runtime.replace('quantity', '1')).stdout).toBe(
			'Item: tea\nCost: 3\nDone\n'
		);
		expect(runProgram(examples.syntax.replace(' +)', ')')).stdout).toBe('Start\nTotal: 3\nEnd\n');
	});

	it('a typo gets the hint', () => {
		expect(lastLine('price = 3\nprint(prise)')).toBe(
			"NameError: name 'prise' is not defined. Did you mean: 'price'?"
		);
	});

	it('the explanation boxes are headed as the text says (EN and DE)', () => {
		const title = (code: string, lang: 'en' | 'de') =>
			explainError(runProgram(code).error!, lang)!.title;
		expect(title(examples.runtime, 'en')).toBe('Unknown name');
		expect(title(examples.runtime, 'de')).toBe('Unbekannter Name');
		expect(title(examples.syntax, 'en')).toBe('Invalid syntax');
		expect(title(examples.syntax, 'de')).toBe('Ungültige Syntax');
	});
});
