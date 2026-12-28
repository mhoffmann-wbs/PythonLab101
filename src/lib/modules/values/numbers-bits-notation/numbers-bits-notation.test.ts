import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panel, the Predict, the TryThis tasks
// and the common mistakes.
const last = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('values/numbers-bits-notation (Python in .venv)', () => {
	it('prefixes: 31, 0b101, 0o17, 0x1F; hex digits in either case', () => {
		expect(runSnippet('print(31, 0b101, 0o17, 0x1F, 0xff == 0xFF)')).toBe('31 5 15 31 True\n');
		expect(runSnippet('print(type(0b101), 0x1F)')).toBe("<class 'int'> 31\n");
	});

	it('bin, oct, hex give text', () => {
		expect(runSnippet('print(bin(5), oct(15), hex(255), type(bin(5)))')).toBe(
			"0b101 0o17 0xff <class 'str'>\n"
		);
	});

	it('colour 0xFF8000: red 255, green 128, blue 0', () => {
		expect(runSnippet('c = 0xFF8000\nprint(c >> 16, (c >> 8) & 0xFF, c & 0xFF)')).toBe(
			'255 128 0\n'
		);
	});

	it('underscores, and a leading zero is an error', () => {
		expect(runSnippet('print(1_000_000)')).toBe('1000000\n');
		expect(last('print(07)')).toBe(
			'SyntaxError: leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers'
		);
		expect(runSnippet('print(0o7)')).toBe('7\n');
	});

	it('scientific notation: 1.5e3, 1e-4, and print shows 1e+16 and 1e-05', () => {
		expect(runSnippet('print(1.5e3, 1e-4, type(1e3))')).toBe("1500.0 0.0001 <class 'float'>\n");
		expect(runSnippet('print(1.5e3 == 1.5 * 10 ** 3)')).toBe('True\n');
		expect(runSnippet('print(1e16, 1e-5, 1e15)')).toBe('1e+16 1e-05 1000000000000000.0\n');
	});

	it('the table of bitwise operators for 12 and 10', () => {
		expect(
			runSnippet(
				'print(bin(12), bin(10))\nprint(bin(12 & 10), 12 & 10)\nprint(bin(12 | 10), 12 | 10)\nprint(bin(12 ^ 10), 12 ^ 10)\nprint(bin(12 << 1), 12 << 1)\nprint(bin(12 >> 2), 12 >> 2)\nprint(~12)'
			)
		).toBe(
			['0b1100 0b1010', '0b1000 8', '0b1110 14', '0b110 6', '0b11000 24', '0b11 3', '-13', ''].join(
				'\n'
			)
		);
	});

	it('shifts double and halve; ~x is -x - 1', () => {
		expect(runSnippet('print(5 << 1, 5 >> 1, 7 >> 1, ~5)')).toBe('10 2 3 -6\n');
		expect(runSnippet('print(all(~x == -x - 1 for x in range(-20, 20)))')).toBe('True\n');
	});

	it('flags: 6 0b110, then 2, 0, 4', () => {
		expect(runProgram(examples.flags).stdout).toBe('6 0b110\n2\n0\n4\n');
	});

	it('Predict: 2, 7, 5', () => {
		expect(runProgram(examples.predict).stdout).toBe('2\n7\n5\n');
	});

	it('TryThis: all three permissions, 255 three ways, 1e+16 and 1e15, int() with a base', () => {
		expect(
			runSnippet(
				examples.flags
					.replace('read | write', 'read | write | execute')
					.split('\n')
					.slice(0, 5)
					.join('\n')
			)
		).toBe('7 0b111\n');
		expect(runSnippet('print(0xFF, 0b1111_1111, 0o377)')).toBe('255 255 255\n');
		expect(runSnippet('print(int("ff", 16), int("101", 2))')).toBe('255 5\n');
	});

	it('mistakes: | is not "or", ^ is not a power, bin() gives a str', () => {
		expect(runSnippet('print(6 | 3, 2 ^ 3, 2 ** 3, bin(0b010 ^ 0b011))')).toBe('7 1 8 0b1\n');
	});
});
