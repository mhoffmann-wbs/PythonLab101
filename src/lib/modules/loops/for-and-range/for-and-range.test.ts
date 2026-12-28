import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('loops/for-and-range step-through', () => {
	const steps = traces.traces.laps.steps as TraceStep[];
	const number = (s: TraceStep) => s.frames[0]!.vars.find((b) => b.name === 'number')?.value;

	it('the for line runs at the start of every round and once more when range is used up', () => {
		expect(steps.filter((s) => s.event === 'line').map((s) => s.line)).toEqual([
			1, 2, 1, 2, 1, 2, 1, 3
		]);
	});

	it('number is rebound to 1, 2, 3 in the three rounds and still 3 at the end', () => {
		const inBody = steps.filter((s) => s.event === 'line' && s.line === 2);
		expect(inBody.map((s) => (number(s) as { repr: string }).repr)).toEqual(['1', '2', '3']);
		expect(number(steps.at(-1)!)).toMatchObject({ repr: '3' });
	});

	it('the output is three Lap lines and the last sentence', () => {
		expect(steps.map((s) => s.out).join('')).toBe(
			'Lap 1\nLap 2\nLap 3\nFinished, last lap was 3\n'
		);
	});
});

describe.skipIf(!hasVenvPython())('loops/for-and-range (Python in .venv)', () => {
	it('the three forms of range, the stop excluded, counts', () => {
		const show = (e: string) => runSnippet(`print(list(${e}))`).trim();
		expect(show('range(4)')).toBe('[0, 1, 2, 3]');
		expect(show('range(2, 6)')).toBe('[2, 3, 4, 5]');
		expect(show('range(0, 10, 3)')).toBe('[0, 3, 6, 9]');
		expect(show('range(10, 0, -3)')).toBe('[10, 7, 4, 1]');
		expect(runSnippet('print(len(range(5)), len(range(2, 6)))')).toBe('5 4\n');
		expect(show('range(1, 5)')).toBe('[1, 2, 3, 4]');
	});

	it('laps panel: three laps, then the last value of number', () => {
		expect(runProgram(examples.laps).stdout).toBe(
			'Lap 1\nLap 2\nLap 3\nFinished, last lap was 3\n'
		);
	});

	it('Predict: range(2, 8, 2) prints 2 4 6', () => {
		expect(runProgram(examples.predict).stdout).toBe('2\n4\n6\n');
	});

	it('a text gives its characters one by one', () => {
		expect(runSnippet('for letter in "cat":\n    print(letter)')).toBe('c\na\nt\n');
	});

	it('TryThis: range(1, 6) ends with 5; "cat"; a countdown', () => {
		const out = (stop: string) =>
			runProgram(examples.laps.replace('range(1, 4)', stop)).stdout.trimEnd().split('\n');
		expect(out('range(1, 6)').at(-2)).toBe('Lap 5');
		expect(out('"cat"')).toEqual(['Lap c', 'Lap a', 'Lap t', 'Finished, last lap was t']);
		expect(out('range(3, 0, -1)').slice(0, 3)).toEqual(['Lap 3', 'Lap 2', 'Lap 1']);
	});

	it('mistake: changing i in the body does not change the next round', () => {
		expect(runProgram('for i in range(3):\n    i = i * 10\n    print(i)').stdout).toBe(
			'0\n10\n20\n'
		);
	});

	it('mistake: after an empty loop the variable does not exist; range(2.5) is a TypeError', () => {
		expect(lastLine('for turn in range(0):\n    pass\nprint(turn)')).toBe(
			"NameError: name 'turn' is not defined"
		);
		expect(lastLine('range(2.5)')).toBe(
			"TypeError: 'float' object cannot be interpreted as an integer"
		);
	});
});
