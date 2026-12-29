import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis tasks.
const out = (code: string) => runProgram(code).stdout;
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('ecosystem/scikit-learn (Python in .venv)', () => {
	it('fit panel: the model prints as LinearRegression(), the prediction for 5 hours is 90.0', () => {
		expect(out(examples.fit)).toBe('LinearRegression()\n90.0\n');
	});

	it('rule panel: 10 points per hour, 40 points at zero hours', () => {
		expect(out(examples.rule)).toBe('10.0\n40.0\n');
	});

	it('Predict output: 10 hours give 140.0', () => {
		expect(out(examples.predict)).toBe('140.0\n');
	});

	it('TryThis: several rows at once give one answer each', () => {
		expect(out(examples.two)).toBe('40.0\n90.0\n100.0\n');
	});

	it('mistakes: a flat list for X, predict before fit', () => {
		const setup = 'from sklearn.linear_model import LinearRegression\n\n';
		expect(
			runProgram(setup + 'LinearRegression().fit([1, 2, 3], [1, 2, 3])\n').error!.traceback
		).toContain('ValueError: Expected 2D array, got 1D array instead:');
		expect(lastLine(setup + 'LinearRegression().predict([[5]])\n')).toBe(
			"sklearn.exceptions.NotFittedError: This LinearRegression instance is not fitted yet. Call 'fit' with appropriate arguments before using this estimator."
		);
	});

	it('TryThis: a decision tree stays within the examples; mistake: the line at 100 hours', () => {
		const tree = examples.two
			.replace(
				'from sklearn.linear_model import LinearRegression',
				'from sklearn.tree import DecisionTreeRegressor'
			)
			.replace('LinearRegression()', 'DecisionTreeRegressor()');
		expect(runProgram(tree).stdout).toBe('50.0\n80.0\n80.0\n');
		expect(runProgram(examples.predict.replace('[[10]]', '[[100]]')).stdout).toBe('1040.0\n');
	});
});
