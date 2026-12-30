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

describe('loops/break-continue-pass while True step-through', () => {
	const steps = traces.traces.untilDone.steps as TraceStep[];
	const lineSteps = steps.filter((s) => s.event === 'line');

	it('each round reads first, then checks; done runs break and jumps to print', () => {
		expect(lineSteps.map((s) => s.line)).toEqual([1, 2, 3, 4, 6, 2, 3, 4, 6, 2, 3, 4, 5, 7]);
	});

	it("line is '4', '7', 'done' at the if; total grows to 4, then 11", () => {
		expect(lineSteps.filter((s) => s.line === 4).map((s) => val(s, 'line'))).toEqual([
			"'4'",
			"'7'",
			"'done'"
		]);
		expect(lineSteps.filter((s) => s.line === 2).map((s) => val(s, 'total'))).toEqual([
			'0',
			'4',
			'11'
		]);
	});

	it('the output: Total: 11', () => {
		expect(steps.map((s) => s.out).join('')).toBe(
			'Price or done: 4\nPrice or done: 7\nPrice or done: done\nTotal: 11\n'
		);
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

	it('while True and the read-first loop print the same', () => {
		for (const stdin of ['4\n7\ndone\n', 'done\n']) {
			expect(runProgram(examples.readFirst, { stdin }).stdout).toBe(
				runProgram(examples.untilDone, { stdin }).stdout
			);
		}
		expect(runProgram(examples.readFirst, { stdin: '4\n7\ndone\n' }).stdout).toContain(
			'Total: 11\n'
		);
	});

	it('mistake: converting before the check fails on done', () => {
		const code = examples.untilDone
			.replace('line = input("Price or done: ")', 'line = int(input("Price or done: "))')
			.replace('int(line)', 'line');
		expect(
			runProgram(code, { stdin: '4\ndone\n' }).error!.traceback.trimEnd().split('\n').at(-1)
		).toBe("ValueError: invalid literal for int() with base 10: 'done'");
	});

	it('mistake: an empty if body is an IndentationError', () => {
		expect(lastLine('n = 4\nif n > 3:\nprint("big")')).toBe(
			"IndentationError: expected an indented block after 'if' statement on line 2"
		);
	});
});
