import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
describe('decisions/elif-chains step-through', () => {
	const steps = traces.traces.grade.steps as TraceStep[];

	it('the ▶ asks lines 2, 4, 6, runs line 7 and jumps past the else block to line 10', () => {
		const lines = steps.filter((s) => s.event === 'line').map((s) => s.line);
		expect(lines).toEqual([1, 2, 4, 6, 7, 10]);
	});

	it('prints Grade: C', () => {
		expect(steps.map((s) => s.out).join('')).toBe('Grade: C\n');
	});
});

describe.skipIf(!hasVenvPython())('decisions/elif-chains (Python in .venv)', () => {
	const grade = (score: number) =>
		runProgram(examples.grade.replace('score = 74', `score = ${score}`)).stdout;

	it('grade: 74 is a C; the boundaries belong to the upper grade', () => {
		expect(grade(74)).toBe('Grade: C\n');
		expect(grade(90)).toBe('Grade: A\n');
		expect(grade(89)).toBe('Grade: B\n');
		expect(grade(69)).toBe('Grade: F\n');
	});

	it('wrongOrder: 94 gets a C', () => {
		expect(runProgram(examples.wrongOrder).stdout).toBe('Grade: C\n');
	});

	it('Predict: separate ifs run more than one block', () => {
		expect(runProgram(examples.predict).stdout).toBe('big\nmedium\n');
		expect(runProgram(examples.predict.replace(/\nif n > (5|20)/g, '\nelif n > $1')).stdout).toBe(
			'big\n'
		);
	});

	it('TryThis: with if instead of elif, 95 ends as C (the else belongs to the last if)', () => {
		const code = examples.grade.replaceAll('elif', 'if').replace('score = 74', 'score = 95');
		expect(runProgram(code).stdout).toBe('Grade: C\n');
	});

	it('mistake: else without a colon', () => {
		const r = runProgram('x = 1\nif x > 1:\n    print(1)\nelse\n    print(2)');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe("SyntaxError: expected ':'");
	});
});
