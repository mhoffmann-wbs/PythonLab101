import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis tasks.
const out = (code: string) => runProgram(code).stdout;
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('ecosystem/numpy (Python in .venv)', () => {
	it('convert panel: the array, then every value in Fahrenheit', () => {
		expect(out(examples.convert)).toBe('[18.5 21.  23.5 19. ]\n[65.3 69.8 74.3 66.2]\n');
	});

	it('the list way needs a comprehension and prints a list', () => {
		expect(out(examples.listWay)).toBe('[65.3, 69.8, 74.3, 66.2]\n');
	});

	it('summary panel: mean, max, min; a mask; the values above 20', () => {
		expect(out(examples.summary)).toBe('20.5 23.5 18.5\n[False  True  True False]\n[21.  23.5]\n');
	});

	it('Predict output', () => {
		expect(out(examples.predict)).toBe('[1, 2, 3, 1, 2, 3]\n[2 4 6]\n');
	});

	it('bill panel: price times amount per item, then the sum', () => {
		expect(out(examples.bill)).toBe('[5. 4. 6.]\n15.0\n');
	});

	it('TryThis: temps < 20 picks 18.5 and 19.0; + on two arrays adds pairwise', () => {
		expect(out(examples.summary.replace('temps[temps > 20]', 'temps[temps < 20]'))).toContain(
			'[18.5 19. ]\n'
		);
		expect(out('import numpy as np\n\nprint(np.array([1, 2, 3]) + np.array([4, 5, 6]))\n')).toBe(
			'[5 7 9]\n'
		);
		expect(out('print([1, 2, 3] + [4, 5, 6])\n')).toBe('[1, 2, 3, 4, 5, 6]\n');
	});

	it('mistakes: and on arrays, & with parentheses, mixed types, the type', () => {
		const setup = 'import numpy as np\n\ntemps = np.array([18.5, 21.0, 23.5, 19.0])\n';
		expect(lastLine(setup + 'print(temps[temps > 19 and temps < 23])\n')).toBe(
			'ValueError: The truth value of an array with more than one element is ambiguous. Use a.any() or a.all()'
		);
		expect(out(setup + 'print(temps[(temps > 19) & (temps < 23)])\n')).toBe('[21.]\n');
		expect(out('import numpy as np\n\nprint(np.array([1, "two", 3]))\n')).toBe("['1' 'two' '3']\n");
		expect(out(setup + 'print(type(temps))\n')).toBe("<class 'numpy.ndarray'>\n");
		expect(lastLine('temps = np.array([1, 2])\n')).toBe("NameError: name 'np' is not defined");
	});
});
