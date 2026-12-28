import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis
// tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('functions/args-kwargs (Python in .venv)', () => {
	it('order: tuple and dict, empty extras, unpacking', () => {
		expect(runProgram(examples.order).stdout).toBe(
			"Ana ('tea', 'cake') {'table': 4, 'paid': True}\nAna () {}\nBen ('soup', 'bread') {'table': 2}\n"
		);
	});

	it('unpacking equals the explicit call', () => {
		const code =
			examples.order.split('\n\npicked')[0]! + '\norder("Ben", "soup", "bread", table=2)';
		expect(runProgram(code).stdout.split('\n').at(-2)).toBe("Ben ('soup', 'bread') {'table': 2}");
	});

	it('Predict: 2 1', () => {
		expect(runProgram(examples.predict).stdout).toBe('2 1\n');
	});

	it('TryThis: three items; order(table=1) misses customer', () => {
		expect(runProgram(examples.order + '\norder("Cy", "pie", "tea", "milk")').stdout).toMatch(
			/Cy \('pie', 'tea', 'milk'\) \{\}\n$/
		);
		expect(lastLine(examples.order + '\norder(table=1)')).toBe(
			"TypeError: order() missing 1 required positional argument: 'customer'"
		);
	});

	it('mistake: order() misses customer', () => {
		expect(lastLine('def order(customer, *items, **options):\n    pass\n\norder()')).toBe(
			"TypeError: order() missing 1 required positional argument: 'customer'"
		);
	});
});
