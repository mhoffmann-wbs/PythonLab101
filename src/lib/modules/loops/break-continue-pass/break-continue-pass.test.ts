import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de.md} makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const val = (s: TraceStep, name: string) => {
	const v = s.frames[0]!.vars.find((b) => b.name === name)?.value;
	return v && 'repr' in v ? v.repr : undefined;
};
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('loops/break-continue-pass step-through', () => {
	const steps = traces.traces.search.steps as TraceStep[];

	it('three characters go on to the counter; the fourth is the space and runs break', () => {
		const lines = steps.filter((s) => s.event === 'line').map((s) => s.line);
		expect(lines).toEqual([1, 2, 3, 4, 6, 3, 4, 6, 3, 4, 6, 3, 4, 5, 7]);
	});

	it('after break the arrow is on print, position is 3 and char still holds the space', () => {
		const last = steps.filter((s) => s.event === 'line').at(-1)!;
		expect(last.line).toBe(7);
		expect(val(last, 'position')).toBe('3');
		expect(val(last, 'char')).toBe("' '");
	});

	it('the output', () => {
		expect(steps.map((s) => s.out).join('')).toBe('First space at position 3\n');
	});
});

describe.skipIf(!hasVenvPython())('loops/break-continue-pass (Python in .venv)', () => {
	it('search panel: position 3', () => {
		expect(runProgram(examples.search).stdout).toBe('First space at position 3\n');
	});

	it('Predict: continue skips 3', () => {
		expect(runProgram(examples.predict).stdout).toBe('1\n2\n4\n5\n');
	});

	it('TryThis: continue gives 7, pass gives 8, no space gives 7', () => {
		const out = (code: string) => runProgram(code).stdout;
		expect(out(examples.search.replace('break', 'continue'))).toBe('First space at position 7\n');
		expect(out(examples.search.replace('break', 'pass'))).toBe('First space at position 8\n');
		expect(out(examples.search.replace('tea time', 'teatime'))).toBe('First space at position 7\n');
	});

	it('mistake: break leaves only the inner loop', () => {
		expect(runProgram(examples.nested).stdout).toBe('0 0\n1 0\n2 0\n');
	});

	it('mistake: continue before the counter in a while loop never ends', () => {
		const [trace] = traceSnippets([{ code: examples.whileContinue, maxSteps: 60 }]);
		expect(trace!.truncated).toBe(true);
		expect(val(trace!.steps.at(-1)!, 'n')).toBe('2');
	});

	it('mistake: an empty if body is an IndentationError', () => {
		expect(lastLine('n = 4\nif n > 3:\nprint("big")')).toBe(
			"IndentationError: expected an indented block after 'if' statement on line 2"
		);
	});
});
