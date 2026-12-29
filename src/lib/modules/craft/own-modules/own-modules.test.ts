import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import files from './files.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const run = (code: string, f: Record<string, string> = files.prices) =>
	runProgram(code, { files: f }).stdout;
const lastLine = (code: string, f: Record<string, string> = files.prices) =>
	runProgram(code, { files: f }).error!.traceback.trimEnd().split('\n').at(-1);

describe('craft/own-modules step-through', () => {
	const steps = traces.traces.use.steps as TraceStep[];

	it('only the lines of main.py are stepped (1, 3, 4, 5), then it ends', () => {
		expect(steps.filter((s) => s.event === 'line').map((s) => s.line)).toEqual([1, 3, 4, 5]);
		expect(steps.at(-1)!.event).toBe('end');
	});

	it('the file prints during the import step, and prices points to a module', () => {
		expect(steps[1]!.out).toBe('prices.py is loading\n');
		const binding = steps[1]!.frames[0]!.vars.find((b) => b.name === 'prices')!;
		expect(binding.value).toEqual({ ref: expect.any(Number) });
		const obj = steps[1]!.heap.find((o) => o.kind === 'module');
		expect(obj).toMatchObject({ kind: 'module', name: 'prices' });
	});

	it('gross points to 60.0 and the output ends with the two prints', () => {
		expect(steps.at(-1)!.frames[0]!.vars.find((b) => b.name === 'gross')!.value).toEqual({
			repr: '60.0',
			type: 'float'
		});
		expect(steps.map((s) => s.out).join('')).toBe('prices.py is loading\nVAT: 0.2\nGross: 60.0\n');
	});
});

describe.skipIf(!hasVenvPython())('craft/own-modules (Python in .venv)', () => {
	it('importing twice runs the file once; the guarded lines do not run', () => {
		expect(run(examples.twice)).toBe('prices.py is loading\nVAT: 0.2\nGross: 60.0\n');
	});

	it('from-import runs the whole file and prints 50.0', () => {
		expect(run(examples.fromImport)).toBe('prices.py is loading\n50.0\n');
	});

	it('__name__ is __main__ in main.py and prices in the module', () => {
		expect(run(examples.names)).toBe('prices.py is loading\n__main__\nprices\n');
	});

	it('running prices.py itself runs the guarded lines', () => {
		expect(run(files.prices['prices.py'], {})).toBe(
			'prices.py is loading\nTesting prices.py\n60.0\n'
		);
	});

	it('predict', () => {
		expect(run(examples.predict)).toBe('prices.py is loading\n12.0\nTrue\n');
	});

	it('a file named statistics.py hides the standard library module', () => {
		expect(lastLine(examples.shadow, files.shadow)).toBe(
			"AttributeError: module 'statistics' has no attribute 'mean' (consider renaming 'statistics.py' since it has the same name as the standard library module named 'statistics' and prevents importing that standard library module)"
		);
	});

	it('the helper file works under another name', () => {
		const code = 'import stats_helpers\n\nprint(stats_helpers.average([2, 4, 9]))';
		expect(run(code, { 'stats_helpers.py': files.shadow['statistics.py'] })).toBe('5.0\n');
		// Renamed, the file no longer hides the real module.
		expect(run(examples.shadow, { 'stats_helpers.py': files.shadow['statistics.py'] })).toBe('5\n');
	});

	describe('TryThis', () => {
		it('adding the net price prints Net: 50.0', () => {
			expect(run(`${examples.twice}\nprint("Net:", prices.net_price(60))`)).toBe(
				'prices.py is loading\nVAT: 0.2\nGross: 60.0\nNet: 50.0\n'
			);
		});

		it('prices.vat is an AttributeError (with a hint for VAT)', () => {
			expect(lastLine(examples.twice.replace('prices.VAT', 'prices.vat'))).toBe(
				"AttributeError: module 'prices' has no attribute 'vat'. Did you mean: 'VAT'?"
			);
		});

		it('prices after from-import is a NameError', () => {
			expect(lastLine('from prices import net_price\n\nprint(prices.VAT)')).toBe(
				"NameError: name 'prices' is not defined"
			);
		});
	});

	describe('common mistakes', () => {
		it('import price (misspelled) is a ModuleNotFoundError', () => {
			expect(lastLine('import price\n')).toBe("ModuleNotFoundError: No module named 'price'");
		});
	});
});
