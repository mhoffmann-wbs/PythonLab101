import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('decisions/booleans-comparisons step-through', () => {
	const steps = traces.traces.ok.steps as TraceStep[];
	const at = (i: number) =>
		Object.fromEntries(steps[i]!.frames[0]!.vars.map((b) => [b.name, b.value]));

	it('ok holds the bool True, drawn next to the name; the comparison is gone after line 3', () => {
		expect(at(3).ok).toEqual({ repr: 'True', type: 'bool' });
		expect(Object.keys(at(3))).toEqual(['height', 'minimum', 'ok']);
	});

	it('prints True', () => {
		expect(steps.map((s) => s.out).join('')).toBe('True\n');
	});
});

describe.skipIf(!hasVenvPython())('decisions/booleans-comparisons (Python in .venv)', () => {
	it('ride: True, False, True, False, the type is bool', () => {
		expect(runProgram(examples.ride).stdout).toBe("True\nFalse\nTrue\nFalse\n<class 'bool'>\n");
	});

	it('Predict: equal speeds', () => {
		expect(runProgram(examples.predict).stdout).toBe('False\nTrue\nTrue\n');
	});

	it('more: case matters, alphabet, "5" == 5, chained comparisons', () => {
		expect(runProgram(examples.more).stdout).toBe('True\nFalse\nTrue\nFalse\nTrue\nFalse\n');
		expect(runProgram('print("Zoo" < "apple")').stdout).toBe('True\n');
	});

	it('= assigns, == asks and changes nothing', () => {
		expect(runProgram('height = 150\nprint(height == 140)\nprint(height)').stdout).toBe(
			'False\n150\n'
		);
	});

	it('TryThis: height 140 flips the >= / < pair and the == lines; 3 == 3.0', () => {
		expect(runProgram(examples.ride.replace('height = 150', 'height = 140')).stdout).toBe(
			"True\nFalse\nFalse\nTrue\n<class 'bool'>\n"
		);
		expect(runProgram('print(3 == 3.0)').stdout).toBe('True\n');
	});

	it('mistakes: "5" < 5 is a TypeError; int("5") < 5 is fine; lowercase true is a NameError', () => {
		expect(lastLine(examples.mixed)).toBe(
			"TypeError: '<' not supported between instances of 'str' and 'int'"
		);
		expect(runProgram('print(int("5") < 5)').stdout).toBe('False\n');
		expect(lastLine('print(true)')).toMatch(/^NameError: name 'true' is not defined\b/);
	});
});
