import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-throughs, the Python panels, the Predict
// and the TryThis tasks.
const lines = (steps: TraceStep[]) => steps.filter((s) => s.event === 'line').map((s) => s.line);
const out = (steps: TraceStep[]) => steps.map((s) => s.out).join('');

describe('loops/loop-else step-throughs', () => {
	it('9: break at divisor 3 skips the else part', () => {
		const steps = traces.traces.composite.steps as TraceStep[];
		expect(lines(steps)).toEqual([1, 2, 3, 2, 3, 4, 5]);
		expect(out(steps)).toBe('9 is divisible by 3\n');
	});

	it('5: divisors 2, 3, 4 are tried, then the arrow goes into the else part', () => {
		const steps = traces.traces.prime.steps as TraceStep[];
		expect(lines(steps)).toEqual([1, 2, 3, 2, 3, 2, 3, 2, 7]);
		expect(out(steps)).toBe('5 is prime\n');
	});
});

describe.skipIf(!hasVenvPython())('loops/loop-else (Python in .venv)', () => {
	const run = (code: string) => runProgram(code).stdout;

	it('panel: 21 is divisible by 3, no else', () => {
		expect(run(examples.prime)).toBe('21 is divisible by 3\n');
	});

	it('Predict: a loop without break runs the else part', () => {
		expect(run(examples.predict)).toBe('0\n1\n2\ndone\n');
	});

	it('while-else: finished with 3', () => {
		expect(run(examples.whileElse)).toBe('finished with 3\n');
	});

	it('TryThis: 13 is prime, 2 is prime, a break first skips the else part', () => {
		expect(run(examples.prime.replace('21', '13'))).toBe('13 is prime\n');
		expect(run(examples.prime.replace('21', '2'))).toBe('2 is prime\n');
		expect(
			run(examples.prime.replace('21', '13').replace('    if number', '    break\n    if number'))
		).toBe('');
	});

	it('mistake: else under the if prints 21 is prime in round one', () => {
		const code = examples.prime.replace(
			'        break\nelse:\n    print(number, "is prime")',
			'        break\n    else:\n        print(number, "is prime")'
		);
		expect(run(code)).toBe('21 is prime\n21 is divisible by 3\n');
	});

	it('mistake: 1 comes out as prime', () => {
		expect(run(examples.prime.replace('21', '1'))).toBe('1 is prime\n');
	});

	it('a loop that never ran also runs the else part', () => {
		expect(runSnippet('for i in range(0):\n    pass\nelse:\n    print("else")')).toBe('else\n');
	});
});
