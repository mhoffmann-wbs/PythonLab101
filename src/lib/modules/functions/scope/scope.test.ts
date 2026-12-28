import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('functions/scope step-through', () => {
	const steps = traces.traces.shadow.steps as TraceStep[];
	const vars = (i: number, frame: number) =>
		Object.fromEntries(
			steps[i]!.frames[frame]!.vars.map((b) => [b.name, 'repr' in b.value ? b.value.repr : '#'])
		);

	it('two frames each have a total: global 10, local 8', () => {
		expect(steps[4]!.frames.map((f) => f.name)).toEqual(['Global', 'double']);
		expect(vars(4, 0).total).toBe('10');
		expect(vars(4, 1).total).toBe('8');
	});

	it('after the return the frame is gone, global total is still 10, output 8 10', () => {
		expect(steps[6]!.frames.map((f) => f.name)).toEqual(['Global']);
		expect(vars(6, 0)).toMatchObject({ total: '10', answer: '8' });
		expect(steps.map((s) => s.out).join('')).toBe('8 10\n');
	});
});

describe.skipIf(!hasVenvPython())('functions/scope (Python in .venv)', () => {
	it('rate: a global is read inside the function', () => {
		expect(runProgram(examples.rate).stdout).toBe('60.0\n');
	});

	it('Predict: the local count hides, the global stays 5', () => {
		expect(runProgram(examples.predict).stdout).toBe('5\n');
	});

	it('counter: UnboundLocalError (3.14 message)', () => {
		expect(lastLine(examples.counter)).toBe(
			"UnboundLocalError: cannot access local variable 'visits' where it is not associated with a value"
		);
	});

	it('TryThis: global visits prints 1; the parameter version too', () => {
		const withGlobal = examples.counter.replace(
			'def visit():\n',
			'def visit():\n    global visits\n'
		);
		expect(runProgram(withGlobal).stdout).toBe('1\n');
		const param =
			'visits = 0\n\n\ndef visit(count):\n    return count + 1\n\n\nvisits = visit(visits)\nprint(visits)';
		expect(runProgram(param).stdout).toBe('1\n');
	});

	it('mistake: a local name is gone outside', () => {
		expect(lastLine('def f():\n    x = 1\n\n\nf()\nprint(x)')).toBe(
			"NameError: name 'x' is not defined"
		);
	});
});
