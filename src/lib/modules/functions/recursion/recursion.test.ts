import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('functions/recursion step-through', () => {
	const steps = traces.traces.factorial.steps as TraceStep[];
	const ns = (i: number) =>
		steps[i]!.frames.slice(1).map((f) => {
			const v = f.vars.find((b) => b.name === 'n')!.value;
			return 'repr' in v ? v.repr : '#';
		});

	it('the stack grows to four frames with n = 4, 3, 2, 1', () => {
		expect(Math.max(...steps.map((s) => s.frames.length))).toBe(5);
		expect(ns(8)).toEqual(['4', '3', '2', '1']);
	});

	it('the base case returns 1; then 2, 6, 24 as the frames go away', () => {
		const returns = steps.filter((s) => s.event === 'return').map((s) => s.retval);
		expect(returns.map((r) => r && 'repr' in r && r.repr)).toEqual(['1', '2', '6', '24']);
		expect(steps.at(-1)!.frames.map((f) => f.name)).toEqual(['Global']);
		expect(steps.map((s) => s.out).join('')).toBe('24\n');
	});
});

describe.skipIf(!hasVenvPython())('functions/recursion (Python in .venv)', () => {
	it('countdown: 3, 2, 1, Liftoff!', () => {
		expect(runProgram(examples.countdown).stdout).toBe('3\n2\n1\nLiftoff!\n');
	});

	it('Predict: total(3) is 6', () => {
		expect(runProgram(examples.predict).stdout).toBe('6\n');
	});

	it('TryThis: countdown(5); factorial(5) reaches five frames', () => {
		expect(runProgram(examples.countdown.replace('countdown(3)', 'countdown(5)')).stdout).toBe(
			'5\n4\n3\n2\n1\nLiftoff!\n'
		);
		const [trace] = traceSnippets([
			{ ...specs.factorial, code: specs.factorial.code.replace('factorial(4)', 'factorial(5)') }
		]);
		expect(Math.max(...trace!.steps.map((s) => s.frames.length - 1))).toBe(5);
		expect(trace!.steps.map((s) => s.out).join('')).toBe('120\n');
	});

	it('forever: RecursionError, repeated line collapsed, limit about a thousand', () => {
		const r = runProgram(examples.forever);
		expect(r.error!.traceback).toMatch(/\[Previous line repeated \d+ more times\]/);
		expect(lastLine(examples.forever)).toBe('RecursionError: maximum recursion depth exceeded');
		const depth = runProgram(
			'depth = 0\n\n\ndef down():\n    global depth\n    depth += 1\n    down()\n\n\ntry:\n    down()\nexcept RecursionError:\n    print(depth)'
		).stdout;
		expect(Number(depth)).toBeGreaterThan(900);
		expect(Number(depth)).toBeLessThanOrEqual(1000);
	});
});
