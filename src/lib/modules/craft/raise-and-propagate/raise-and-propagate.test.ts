import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { Trace, TraceStep } from '#lib/python/traceTypes.ts';
import { describeStep } from '#lib/viz/steps.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const MSG = 'age cannot be negative';

describe('craft/raise-and-propagate step-through', () => {
	const trace = traces.traces.raise as unknown as Trace;
	const steps = traces.traces.raise.steps as TraceStep[];
	const frames = (i: number) => steps[i]!.frames.map((f) => f.name);

	it('has 15 steps; the code is the one in the examples', () => {
		expect(steps).toHaveLength(15);
		expect(specs.raise.code).toBe(examples.raise);
	});

	it('three frames while check_age runs: Global, read_age, check_age', () => {
		expect(steps[3]!.line).toBe(13);
		expect(frames(7)).toEqual(['Global', 'read_age', 'check_age']);
	});

	it('line 3 raises, then the frames go away one by one', () => {
		expect(steps[8]!.event).toBe('exception');
		expect(steps[8]!.line).toBe(3);
		expect(steps[8]!.detail).toBe(`ValueError: ${MSG}`);
		expect(steps[9]!.line).toBe(9);
		expect(frames(9)).toEqual(['Global', 'read_age']);
		expect(steps[10]!.line).toBe(13);
		expect(frames(10)).toEqual(['Global']);
	});

	it('the step sentences', () => {
		expect(describeStep(trace, 8, 'en')).toEqual([`Line 3 raises \`ValueError: ${MSG}\`.`]);
		expect(describeStep(trace, 9, 'en')).toEqual([
			'`check_age()` does not catch the `ValueError`: its frame goes away.',
			'The exception goes on at line 9 in `read_age()`, where the call was.'
		]);
		expect(describeStep(trace, 10, 'en')).toEqual([
			'`read_age()` does not catch the `ValueError`: its frame goes away.',
			'The exception goes on at line 13 in the `Global` frame, where the call was.'
		]);
		expect(describeStep(trace, 11, 'en')).toEqual([
			'Python skips the rest of the block and jumps to line 14.'
		]);
	});

	it('the print of line 13 never runs: the arrow goes 13, 14, 15, 16', () => {
		expect(steps.filter((s) => s.event === 'line' && s.line! >= 13).map((s) => s.line)).toEqual([
			13, 14, 15, 16
		]);
		expect(steps.map((s) => s.out).at(-1)).toBe('Done\n');
		expect(steps.at(-1)!.event).toBe('end');
	});
});

describe.skipIf(!hasVenvPython())('craft/raise-and-propagate (Python in .venv)', () => {
	it('step-through program: caught at the top', () => {
		expect(runProgram(examples.raise).stdout).toBe(`Problem: ${MSG}\nDone\n`);
	});

	it('uncaught: no output, the traceback the panel shows', () => {
		const r = runProgram(examples.uncaught);
		expect(r.stdout).toBe('');
		expect(r.error!.traceback).toBe(
			[
				'Traceback (most recent call last):',
				'  File "main.py", line 12, in <module>',
				'    print(read_age("-4"))',
				'          ~~~~~~~~^^^^^^',
				'  File "main.py", line 9, in read_age',
				'    return check_age(age)',
				'  File "main.py", line 3, in check_age',
				'    raise ValueError("age cannot be negative")',
				`ValueError: ${MSG}`,
				''
			].join('\n')
		);
	});

	it('bare raise: the note first, then the same ValueError at the top', () => {
		expect(runProgram(examples.reraise).stdout).toBe(
			`read_age: could not use -4\nProblem: ${MSG}\nDone\n`
		);
	});

	it('two kinds, handled differently', () => {
		expect(runProgram(examples.kinds).stdout).toBe(
			'8\nbad value: number cannot be negative\nbad type: number must be an int or a float\n'
		);
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('tea\nProblem: no such item\nDone\n');
	});

	it('TryThis: a good age raises nothing', () => {
		const r = runProgram(examples.raise.replace('"-4"', '"30"'));
		expect(r.stdout).toBe('30\nDone\n');
	});

	it('TryThis: raising a TypeError is not caught by except ValueError', () => {
		const r = runProgram(examples.raise.replace('raise ValueError', 'raise TypeError'));
		expect(r.stdout).toBe('');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(`TypeError: ${MSG}`);
	});

	it('TryThis: without the bare raise, read_age returns None', () => {
		const code = examples.reraise.replace('        raise\n', '');
		expect(code).not.toBe(examples.reraise);
		expect(runProgram(code).stdout).toBe('read_age: could not use -4\nNone\nDone\n');
	});

	it('mistake: a bare class has no message', () => {
		const r = runProgram('raise ValueError');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe('ValueError');
		expect(
			runProgram('try:\n    raise ValueError\nexcept ValueError as e:\n    print(repr(str(e)))')
				.stdout
		).toBe("''\n");
	});
});
