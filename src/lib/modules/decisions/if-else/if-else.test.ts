import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('decisions/if-else step-through', () => {
	const steps = traces.traces.stock.steps as TraceStep[];

	it('the ▶ runs lines 1, 2, 5, 6: it skips the if block and never stops on else:', () => {
		const lines = steps.filter((s) => s.event === 'line').map((s) => s.line);
		expect(lines).toEqual([1, 2, 5, 6]);
	});

	it('prints Sold out, then Thank you', () => {
		expect(steps.map((s) => s.out).join('')).toBe('Sold out\nThank you\n');
	});
});

describe.skipIf(!hasVenvPython())('decisions/if-else (Python in .venv)', () => {
	it('stock: with 0 Sold out, with 5 In stock; Thank you in both cases', () => {
		expect(runProgram(examples.stock).stdout).toBe('Sold out\nThank you\n');
		expect(runProgram(examples.stock.replace('stock = 0', 'stock = 5')).stdout).toBe(
			'In stock\nThank you\n'
		);
	});

	it('Predict: "Tea" == "tea" is False', () => {
		expect(runProgram(examples.predict).stdout).toBe('Not tea\nEnjoy\n');
	});

	it('TryThis: indenting the last print puts it into the else block', () => {
		const code = examples.stock.replace('print("Thank you")', '    print("Thank you")');
		expect(runProgram(code.replace('stock = 0', 'stock = 5')).stdout).toBe('In stock\n');
		expect(runProgram(code).stdout).toBe('Sold out\nThank you\n');
	});

	it('an if without else carries on after the block', () => {
		expect(runProgram('n = 0\nif n > 0:\n    print("a")\nprint("b")').stdout).toBe('b\n');
	});

	it('mistakes: missing indentation, missing colon, = instead of ==', () => {
		expect(lastLine(examples.noIndent)).toBe(
			"IndentationError: expected an indented block after 'if' statement on line 2"
		);
		expect(lastLine(examples.noColon)).toBe("SyntaxError: expected ':'");
		expect(lastLine(examples.assign)).toBe(
			"SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?"
		);
		expect(runProgram(examples.noIndent).stdout).toBe('');
	});

	it('one-line choice: Sold out with 0, In stock with 5, also inside print', () => {
		expect(runProgram(examples.oneLine).stdout).toBe('Sold out\n');
		expect(runProgram(examples.oneLine.replace('stock = 0', 'stock = 5')).stdout).toBe(
			'In stock\n'
		);
		expect(runProgram('stock = 0\nprint("In stock" if stock > 0 else "Sold out")').stdout).toBe(
			'Sold out\n'
		);
	});

	it('mistake: a conditional expression without else', () => {
		expect(lastLine('stock = 0\nlabel = "In stock" if stock > 0')).toBe(
			"SyntaxError: expected 'else' after 'if' expression"
		);
	});
});
