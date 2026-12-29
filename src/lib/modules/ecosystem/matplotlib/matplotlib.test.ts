import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis tasks.
const run = (code: string) => runProgram(code);
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('ecosystem/matplotlib (Python in .venv)', () => {
	it('line panel: no text output, one picture', () => {
		const r = run(examples.line);
		expect(r.stdout).toBe('');
		expect(r.images.length).toBe(1);
	});

	it('labels panel: one picture, no text output', () => {
		const r = run(examples.labels);
		expect(r.stdout).toBe('');
		expect(r.images.length).toBe(1);
	});

	it('bar panel: one picture and the total printed after show()', () => {
		const r = run(examples.bar);
		expect(r.stdout).toBe('54\n');
		expect(r.images.length).toBe(1);
	});

	it('Predict output: the peak is 15 at position 2; one picture', () => {
		const r = run(examples.predict);
		expect(r.stdout).toBe('15 2\n');
		expect(r.images.length).toBe(1);
	});

	it('TryThis: a second plot call lands in the same picture; plt.figure() starts a new one', () => {
		const two =
			'import matplotlib.pyplot as plt\n\nplt.plot([1, 2])\nplt.plot([2, 1])\nplt.show()\n';
		expect(run(two).images.length).toBe(1);
		const figs =
			'import matplotlib.pyplot as plt\n\nplt.plot([1, 2])\nplt.show()\nplt.figure()\nplt.plot([2, 1])\nplt.show()\n';
		expect(run(figs).images.length).toBe(2);
		expect(run(examples.labels.replace('marker="o"', 'color="green"')).images.length).toBe(1);
	});

	it('mistakes: different lengths, no import, a missing plt.show still draws in the panel', () => {
		expect(
			lastLine('import matplotlib.pyplot as plt\n\nplt.plot([1, 2, 3], [4, 5])\nplt.show()\n')
		).toBe('ValueError: x and y must have same first dimension, but have shapes (3,) and (2,)');
		expect(lastLine('plt.plot([1, 2])\n')).toBe("NameError: name 'plt' is not defined");
		expect(run('import matplotlib.pyplot as plt\n\nplt.plot([1, 2])\n').images.length).toBe(1);
	});
});
