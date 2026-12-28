import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import { DEFAULT_TIMEOUT_MS } from '#lib/python/client.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lines = (steps: TraceStep[]) => steps.filter((s) => s.event === 'line').map((s) => s.line);
const names = (step: TraceStep) =>
	Object.fromEntries(
		step.frames[0]!.vars.map((b) => [b.name, 'repr' in b.value ? b.value.repr : '(object)'])
	);

describe('loops/while-loop step-through', () => {
	const steps = traces.traces.savings.steps as TraceStep[];

	it('the arrow jumps from the last body line back to the while line, four times', () => {
		expect(lines(steps)).toEqual([1, 2, 3, 4, 5, 6, 3, 4, 5, 6, 3, 4, 5, 6, 3, 4, 5, 6, 3, 7]);
	});

	it('savings and months are rebound in every round; savings ends on 160 after 4 rounds', () => {
		const atWhile = steps.filter((s) => s.event === 'line' && s.line === 3).map(names);
		expect(atWhile).toEqual([
			{ savings: '10', months: '0' },
			{ savings: '20', months: '1' },
			{ savings: '40', months: '2' },
			{ savings: '80', months: '3' },
			{ savings: '160', months: '4' }
		]);
	});

	it('the output: four Month lines, then the sentence', () => {
		expect(steps.map((s) => s.out).join('')).toBe(
			'Month 1 -> 20\nMonth 2 -> 40\nMonth 3 -> 80\nMonth 4 -> 160\nReached 160 after 4 months\n'
		);
	});
});

describe.skipIf(!hasVenvPython())('loops/while-loop (Python in .venv)', () => {
	it('savings panel: the same output as the step-through', () => {
		expect(runProgram(examples.savings).stdout).toBe(
			'Month 1 -> 20\nMonth 2 -> 40\nMonth 3 -> 80\nMonth 4 -> 160\nReached 160 after 4 months\n'
		);
	});

	it('Predict: counts down 3 2 1, then Go!', () => {
		expect(runProgram(examples.predict).stdout).toBe('3\n2\n1\nGo!\n');
	});

	it('TryThis: start at 200 never runs the body; 1000 takes 7 months to 1280', () => {
		expect(runProgram(examples.savings.replace('savings = 10', 'savings = 200')).stdout).toBe(
			'Reached 200 after 0 months\n'
		);
		const r = runProgram(examples.savings.replace('100', '1000')).stdout.trimEnd().split('\n');
		expect(r.at(-1)).toBe('Reached 1280 after 7 months');
	});

	it('TryThis: savings * 3 leaves 3 rounds (10, 30, 90, 270)', () => {
		const [trace] = traceSnippets([
			{ ...specs.savings, code: specs.savings.code.replace('savings * 2', 'savings * 3') }
		]);
		expect(trace!.steps.map((s) => s.out).join('')).toBe(
			'Month 1 -> 30\nMonth 2 -> 90\nMonth 3 -> 270\nReached 270 after 3 months\n'
		);
	});

	it('mistake: n >= 0 also prints 0', () => {
		expect(runProgram(examples.predict.replace('n > 0', 'n >= 0')).stdout).toBe(
			'3\n2\n1\n0\nGo!\n'
		);
	});

	it('mistake: the endless loop keeps count at 1; with count = count + 1 it ends', () => {
		const [trace] = traceSnippets([{ code: examples.endless, maxSteps: 40 }]);
		expect(trace!.truncated).toBe(true);
		for (const step of trace!.steps.slice(1)) expect(names(step).count).toBe('1');
		const fixed = examples.endless.replace('double = count * 2', 'count = count + 1');
		expect(runProgram(fixed).stdout).toBe('Done\n');
	});

	it('the panel stops a run after 5 seconds', () => {
		expect(DEFAULT_TIMEOUT_MS).toBe(5000);
	});
});
