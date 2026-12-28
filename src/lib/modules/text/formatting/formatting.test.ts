import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis
// tasks. There is no step-through in this module.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
const out = (code: string) => runProgram(code).stdout;

describe.skipIf(!hasVenvPython())('text/formatting (Python in .venv)', () => {
	it('+ with a number fails, str() fixes it', () => {
		expect(lastLine(examples.plus)).toBe('TypeError: can only concatenate str (not "int") to str');
		expect(out(examples.plusFixed)).toBe('Total: 5\n');
	});

	it('sep and end', () => {
		expect(out(examples.sepEnd)).toBe('a-b-c\nloading...done\nxy\n');
	});

	it('f-string: values, expressions, braces, {x=}', () => {
		expect(out(examples.fstring)).toBe('Ada is 36\nnext year: 37\n{age} is 36\nage=36\n');
		expect(out('age = 36\nprint(f"{age + 1=}")')).toBe('age + 1=37\n');
	});

	it('older styles give the same sentence', () => {
		expect(out('name = "Ada"\nage = 36\nprint("{} is {}".format(name, age))')).toBe('Ada is 36\n');
		expect(out('name = "Ada"\nage = 36\nprint("%s is %d" % (name, age))')).toBe('Ada is 36\n');
	});

	it('format specs', () => {
		expect(out(examples.specs)).toBe(
			'3.14\n[     Ada][Ada     ][  Ada   ]\n[      42][42      ][   42   ]\n1,234,567\n00007\n25.6%\n'
		);
		expect(out('print(f"{1234.5:>10,.2f}|")')).toBe('  1,234.50|\n');
	});

	it('receipt', () => {
		const lines = out(examples.receipt).split('\n');
		expect(lines).toEqual([
			'Qty   Price     Total',
			'  1  399.50    399.50',
			'  2  399.50    799.00',
			'  3  399.50  1,198.50',
			'  4  399.50  1,598.00',
			'  5  399.50  1,997.50',
			'        Sum  5,992.50',
			''
		]);
	});

	it('Predict output', () => {
		expect(out(examples.predict)).toBe('   12!3.1!1,000,000\n009\n50%\n');
	});

	it('TryThis: one decimal, zero-padded quantity, other price', () => {
		const one = out(examples.receipt.replace('{price:>7.2f}', '{price:>7.1f}')).split('\n');
		expect(one[1]).toBe('  1   399.5    399.50');
		const pad = out(examples.receipt.replace('print(f"{qty:>3} ', 'print(f"{qty:03d} ')).split(
			'\n'
		);
		expect(pad[0]).toBe('Qty   Price     Total');
		expect(pad[1]).toBe('001  399.50    399.50');
		const cheap = out(examples.receipt.replace('price = 399.5', 'price = 1.5')).split('\n');
		expect(cheap.at(-2)).toBe('        Sum     22.50');
		expect(out('print(1.5, 3.0, 4.5, 6.0, 7.5, 1.5 + 3.0 + 4.5 + 6.0 + 7.5)')).toBe(
			'1.5 3.0 4.5 6.0 7.5 22.5\n'
		);
	});

	it('mistakes', () => {
		expect(out('name = "Ada"\nprint("{name}")')).toBe('{name}\n');
		expect(lastLine('print("Age: " + 36)')).toBe(
			'TypeError: can only concatenate str (not "int") to str'
		);
		expect(lastLine('print(f"{2.5:d}")')).toBe(
			"ValueError: Unknown format code 'd' for object of type 'float'"
		);
		expect(out('print(f"{2:.2f}")')).toBe('2.00\n');
		expect(out('print(type(f"{2.5:.2f}").__name__)')).toBe('str\n');
		expect(out('print("a", end="")\nprint("b")')).toBe('ab\n');
	});
});
