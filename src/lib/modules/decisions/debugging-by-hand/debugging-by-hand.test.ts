import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
describe('decisions/debugging-by-hand step-through', () => {
	const steps = traces.traces.shipping.steps as TraceStep[];
	const vars = (i: number) =>
		Object.fromEntries(
			steps[i]!.frames[0]!.vars.map((b) => [b.name, 'repr' in b.value ? b.value.repr : null])
		);

	it('the ▶ runs lines 1, 2, 5, 6, like the hand-made table', () => {
		expect(steps.filter((s) => s.event === 'line').map((s) => s.line)).toEqual([1, 2, 5, 6]);
	});

	it('total is 50 throughout; shipping is 5 after line 5', () => {
		const lineSteps = steps.filter((s) => s.event === 'line');
		const after6 = steps.indexOf(lineSteps[3]!);
		expect(vars(after6)).toEqual({ total: '50', shipping: '5' });
	});

	it('prints Shipping: 5', () => {
		expect(steps.map((s) => s.out).join('')).toBe('Shipping: 5\n');
	});
});

describe.skipIf(!hasVenvPython())('decisions/debugging-by-hand (Python in .venv)', () => {
	it('the bug: exactly 50 pays shipping', () => {
		expect(runProgram(examples.shipping).stdout).toBe('Shipping: 5\n');
	});

	it('the debug line prints what the text quotes', () => {
		expect(runProgram(examples.debug).stdout).toBe(
			'debug: total is 50 and the test is False\nShipping: 5\n'
		);
	});

	it('the fix prints Shipping: 0 and equals changing > to >= in the buggy code', () => {
		expect(runProgram(examples.fixed).stdout).toBe('Shipping: 0\n');
		expect(examples.shipping.replace('total > 50', 'total >= 50')).toBe(examples.fixed);
	});

	it('TryThis: only 50 differs between the buggy and the fixed version', () => {
		const out = (code: string, n: number) => runProgram(code.replace('30 + 20', String(n))).stdout;
		for (const n of [49, 51]) expect(out(examples.shipping, n)).toBe(out(examples.fixed, n));
		expect(out(examples.shipping, 49)).toBe('Shipping: 5\n');
		expect(out(examples.shipping, 51)).toBe('Shipping: 0\n');
		expect(out(examples.shipping, 50)).not.toBe(out(examples.fixed, 50));
	});

	it('Predict: a is 10, b is 5', () => {
		expect(runProgram(examples.predict).stdout).toBe('10 5\n');
	});
});
