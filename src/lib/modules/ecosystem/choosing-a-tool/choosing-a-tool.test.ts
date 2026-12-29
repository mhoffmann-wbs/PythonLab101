import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels and the Predict.
const out = (code: string) => runProgram(code).stdout;

describe.skipIf(!hasVenvPython())('ecosystem/choosing-a-tool (Python in .venv)', () => {
	it('stdlib panel: the mean, the largest and the smallest value, no package needed', () => {
		expect(out(examples.stdlib)).toBe('20.5\n23.5 18.5\n');
	});

	it('numpy panel: the same numbers', () => {
		expect(out(examples.numpy)).toBe('20.5\n23.5 18.5\n');
	});

	it('Predict output: statistics.mean keeps ints, numpy gives a float', () => {
		expect(out(examples.predict)).toBe('6\n6.0\n');
	});

	it('TryThis: sum / len gives the same average', () => {
		expect(out(examples.stdlib.replace('statistics.mean(temps)', 'sum(temps) / len(temps)'))).toBe(
			'20.5\n23.5 18.5\n'
		);
	});
});
