import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict,
// the TryThis tasks and the table of exception types.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('errors/exceptions-intro step-through', () => {
	const steps = traces.traces.average.steps as TraceStep[];
	const names = (i: number) => steps[i]!.frames.map((f) => f.name);
	const exceptions = steps.map((s, i) => [s, i] as const).filter(([s]) => s.event === 'exception');

	it('has twelve steps and the same code as the panel', () => {
		expect(steps).toHaveLength(12);
		expect(specs.average.code).toBe(examples.average);
	});

	it('two frames are stacked, both values names point to the same empty list', () => {
		const at = steps.findIndex((s) => s.frames.length === 3);
		expect(names(at)).toEqual(['Global', 'report', 'average']);
		const ref = (f: number) => {
			const v = steps[at]!.frames[f]!.vars.find((b) => b.name === 'values')!.value;
			return 'ref' in v ? v.ref : null;
		};
		expect(ref(1)).not.toBeNull();
		expect(ref(1)).toBe(ref(2));
		expect(steps[at]!.heap.find((o) => o.id === ref(1))).toMatchObject({ kind: 'list' });
		expect(steps[at - 1]!.out).toBe('Scores: []\n');
	});

	it('sum of the empty list is 0, then line 3 raises', () => {
		const last = steps.filter((s) => s.event === 'line' && s.line === 3).at(-1)!;
		const total = last.frames[2]!.vars.find((b) => b.name === 'total')!.value;
		expect('repr' in total && total.repr).toBe('0');
		expect(exceptions[0]![0].line).toBe(3);
	});

	it('the exception is seen in average (line 3), report (line 8), then at the top (line 13)', () => {
		expect(exceptions.map(([s]) => s.detail)).toEqual(
			Array(3).fill('ZeroDivisionError: division by zero')
		);
		expect(exceptions.map(([s]) => s.line)).toEqual([3, 8, 13]);
		expect(exceptions.map(([, i]) => names(i))).toEqual([
			['Global', 'report', 'average'],
			['Global', 'report'],
			['Global']
		]);
	});

	it('no return step happens, line 9 and 15 never run, the only output is Scores: []', () => {
		expect(steps.some((s) => s.event === 'return')).toBe(false);
		expect(steps.some((s) => s.event === 'line' && (s.line === 9 || s.line === 15))).toBe(false);
		expect(steps.at(-1)!.event).toBe('error');
		expect(steps.map((s) => s.out).join('')).toBe('Scores: []\n');
	});
});

describe.skipIf(!hasVenvPython())('errors/exceptions-intro (Python in .venv)', () => {
	it('the program prints Scores: [] and stops with the three-level traceback', () => {
		const r = runProgram(examples.average);
		expect(r.stdout).toBe('Scores: []\n');
		const lines = r
			.error!.traceback.trimEnd()
			.split('\n')
			.filter((l) => !/^\s*[~^]+$/.test(l));
		expect(lines).toEqual([
			'Traceback (most recent call last):',
			'  File "main.py", line 13, in <module>',
			'    report(scores)',
			'  File "main.py", line 8, in report',
			'    print("Average:", average(values))',
			'  File "main.py", line 3, in average',
			'    return total / len(values)',
			'ZeroDivisionError: division by zero'
		]);
	});

	it('the traceback has marker lines under the code lines', () => {
		const lines = runProgram(examples.average).error!.traceback.split('\n');
		expect(lines.filter((l) => /^\s*[~^]+$/.test(l))).toHaveLength(3);
	});

	it('Predict output', () => {
		const r = runProgram(examples.predict);
		expect(r.stdout).toBe('start\n2.0\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			'ZeroDivisionError: division by zero'
		);
	});

	it('TryThis: a non-empty list raises nothing', () => {
		const code = examples.average.replace('scores = []', 'scores = [4, 5]');
		const r = runProgram(code);
		expect(r.error).toBeNull();
		expect(r.stdout).toBe('Scores: [4, 5]\nAverage: 4.5\nReport done\nThe end\n');
	});

	it('TryThis: with scores = [4, 5] the stack grows to two frames and each returns', () => {
		const code = specs.average.code.replace('scores = []', 'scores = [4, 5]');
		const [trace] = traceSnippets([{ code }]);
		const steps = trace!.steps;
		expect(Math.max(...steps.map((s) => s.frames.length))).toBe(3);
		expect(steps.filter((s) => s.event === 'return').map((s) => s.frames.at(-1)!.name)).toEqual([
			'average',
			'report'
		]);
		expect(steps.some((s) => s.event === 'exception')).toBe(false);
	});

	it('the table: each type with its last line', () => {
		expect(lastLine('int("abc")')).toBe(
			"ValueError: invalid literal for int() with base 10: 'abc'"
		);
		expect(lastLine('"5" + 5')).toBe('TypeError: can only concatenate str (not "int") to str');
		expect(lastLine('1 / 0')).toBe('ZeroDivisionError: division by zero');
		expect(lastLine('[1, 2, 3][5]')).toBe('IndexError: list index out of range');
		expect(lastLine('{"a": 1}["b"]')).toBe("KeyError: 'b'");
		expect(lastLine('print(total)')).toBe("NameError: name 'total' is not defined");
	});

	it('sum of an empty list is 0, and 0 / 0 raises the same error', () => {
		expect(runProgram('print(sum([]))').stdout).toBe('0\n');
		expect(lastLine('print(0 / 0)')).toBe('ZeroDivisionError: division by zero');
	});

	it('mistake: print needs the value first, so nothing of that line is printed', () => {
		const r = runProgram('print("Average:", 1 / 0)');
		expect(r.stdout).toBe('');
		expect(r.error).not.toBeNull();
	});
});
