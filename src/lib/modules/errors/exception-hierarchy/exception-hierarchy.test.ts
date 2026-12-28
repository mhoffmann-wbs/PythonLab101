import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runSnippet } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('errors/exception-hierarchy step-through', () => {
	const steps = traces.traces.lookups.steps as TraceStep[];
	const names = (i: number) => steps[i]!.frames[0]!.vars.map((b) => b.name);

	it('has thirteen steps', () => {
		expect(steps).toHaveLength(13);
	});

	it('line 4 raises a KeyError and the next step is the except line, with no output yet', () => {
		expect(steps[4]!.event).toBe('exception');
		expect(steps[4]!.line).toBe(4);
		expect(steps[4]!.detail).toBe("KeyError: 'coffee'");
		expect(steps[5]!.line).toBe(5);
		expect(steps[5]!.out).toBe('');
	});

	it('error points to a KeyError object, then is gone after the block', () => {
		expect(names(5)).not.toContain('error');
		expect(names(6)).toContain('error');
		const id = (steps[6]!.frames[0]!.vars.find((b) => b.name === 'error')!.value as { ref: number })
			.ref;
		expect(steps[6]!.heap.find((o) => o.id === id)).toMatchObject({ type: 'KeyError' });
		expect(steps[7]!.out).toBe('caught KeyError\n');
		expect(names(7)).not.toContain('error');
	});

	it('the second lookup raises an IndexError, caught by the same clause', () => {
		expect(steps[9]!.event).toBe('exception');
		expect(steps[9]!.line).toBe(8);
		expect(steps[9]!.detail).toBe('IndexError: list index out of range');
		expect(steps[12]!.out).toBe('caught IndexError\n');
		expect(steps.map((s) => s.out).join('')).toBe('caught KeyError\ncaught IndexError\n');
	});
});

describe.skipIf(!hasVenvPython())('errors/exception-hierarchy (Python in .venv)', () => {
	it('the tree: every parent-child pair the text lists', () => {
		const pairs: [string, string][] = [
			['KeyboardInterrupt', 'BaseException'],
			['Exception', 'BaseException'],
			['ArithmeticError', 'Exception'],
			['ZeroDivisionError', 'ArithmeticError'],
			['LookupError', 'Exception'],
			['IndexError', 'LookupError'],
			['KeyError', 'LookupError'],
			['NameError', 'Exception'],
			['TypeError', 'Exception'],
			['ValueError', 'Exception'],
			['AssertionError', 'Exception']
		];
		const code = pairs.map(([c, p]) => `print(${c}.__bases__ == (${p},))`).join('\n');
		expect(runSnippet(code)).toBe(pairs.map(() => 'True').join('\n') + '\n');
		expect(runSnippet('print(issubclass(KeyboardInterrupt, Exception))')).toBe('False\n');
		expect(runSnippet('print(issubclass(IndexError, KeyError))')).toBe('False\n');
	});

	it('wrong order: the general clause shadows the specific one, without a warning', () => {
		const r = runProgram(examples.wrongOrder);
		expect(r.stdout).toBe('something went wrong\n');
		expect(r.error).toBeFalsy();
		expect(
			runSnippet(`import warnings\nwarnings.simplefilter("error")\n${examples.wrongOrder}`)
		).toBe('something went wrong\n');
	});

	it('right order', () => {
		expect(runProgram(examples.rightOrder).stdout).toBe('division by zero\n');
	});

	it('Predict output: the first fitting clause, LookupError, runs', () => {
		expect(runProgram(examples.predict).stdout).toBe('lookup\n');
	});

	it('last resort and the type name', () => {
		expect(runProgram(examples.lastResort).stdout).toBe('2.0\nzero\nother: TypeError\n');
	});

	it('isinstance', () => {
		expect(runProgram(examples.kind).stdout).toBe('True\nTrue\nFalse\n');
	});

	it('a typo hidden by except Exception, and the loud version', () => {
		expect(runProgram(examples.typo).stdout).toBe('skipped 2.5\nskipped 3.0\ntotal: 0\n');
		const loud = 'total = 0\nfor price in [2.5, 3.0]:\n    total = total + prise\n';
		expect(lastLine(loud)).toBe("NameError: name 'prise' is not defined. Did you mean: 'price'?");
	});

	it('a bare except catches KeyboardInterrupt, except Exception does not', () => {
		const bare = 'try:\n    raise KeyboardInterrupt\nexcept:\n    print("caught")';
		expect(runProgram(bare).stdout).toBe('caught\n');
		const wide = 'try:\n    raise KeyboardInterrupt\nexcept Exception:\n    print("caught")';
		expect(runProgram(wide).error!.type).toBe('KeyboardInterrupt');
	});

	it('KeyError is not caught by except IndexError', () => {
		const code = 'try:\n    {}["a"]\nexcept IndexError:\n    print("x")';
		expect(lastLine(code)).toBe("KeyError: 'a'");
	});

	it('TryThis: with KeyError the first lookup is caught, then the IndexError stops the run', () => {
		const r = runProgram(specs.lookups.code.replaceAll('LookupError', 'KeyError'));
		expect(r.stdout).toBe('caught KeyError\n');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			'IndexError: list index out of range'
		);
	});

	it('TryThis: swapped clauses give division by zero', () => {
		const swapped = [
			'try:',
			'    print(10 / 0)',
			'except ZeroDivisionError:',
			'    print("division by zero")',
			'except Exception:',
			'    print("something went wrong")'
		].join('\n');
		expect(runProgram(swapped).stdout).toBe('division by zero\n');
	});
});
