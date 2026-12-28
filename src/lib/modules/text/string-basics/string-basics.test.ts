import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('text/string-basics step-through', () => {
	const steps = traces.traces.greeting.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const repr = (i: number, id: number) => steps[i]!.heap.find((o) => o.id === id)!;

	it('has ten steps', () => {
		expect(steps).toHaveLength(10);
	});

	it('one string with two names, then a new one-character string', () => {
		const id = ref(1, 'greeting')!;
		expect(steps[1]!.heap).toHaveLength(1);
		expect(ref(2, 'old')).toBe(id);
		expect(steps[2]!.heap).toHaveLength(1);
		expect(JSON.stringify(repr(3, ref(3, 'first')!))).toContain("'h'");
		expect(steps[3]!.heap).toHaveLength(2);
	});

	it('"changing" builds a new string, greeting moves, old keeps the first', () => {
		const hello = ref(3, 'old')!;
		expect(ref(4, 'greeting')).not.toBe(hello);
		expect(ref(4, 'old')).toBe(hello);
		expect(JSON.stringify(repr(4, ref(4, 'greeting')!))).toContain("'Jello'");
		expect(JSON.stringify(repr(4, hello))).toContain("'hello'");
		expect(steps[5]!.out).toBe('Jello hello\n');
	});

	it('last, size and ends', () => {
		expect(JSON.stringify(repr(6, ref(6, 'last')!))).toContain("'o'");
		expect(JSON.stringify(repr(7, ref(7, 'size')!))).toContain('5');
		expect(JSON.stringify(repr(8, ref(8, 'ends')!))).toContain("'ho'");
		expect(steps.map((s) => s.out).join('')).toBe('Jello hello\nho 5\n');
	});
});

describe.skipIf(!hasVenvPython())('text/string-basics (Python in .venv)', () => {
	it('code: the output the text states', () => {
		expect(runProgram(examples.code).stdout).toBe(
			'9\nK B\nX -\n4711\nKB X\nX-1174-BK\nTrue False\n'
		);
	});

	it('build: initials, join, repeat, loops', () => {
		expect(runProgram(examples.build).stdout).toBe('GH\nGrace Hopper\n----------\nc\na\nt\n3\n');
		expect(runProgram('print("ab" * 3)').stdout).toBe('ababab\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('desserts\ntre\nsed\n');
	});

	it('slices never fail', () => {
		expect(
			runProgram(
				'code = "KB-4711-X"\nprint(code[3:100])\nprint(repr(code[5:2]))\nprint(len(code[3:7]))'
			).stdout
		).toBe("4711-X\n''\n4\n");
	});

	it('TryThis: item assignment in the step-through code', () => {
		const code = specs.greeting.code.replace('greeting = "J" + greeting[1:]', 'greeting[0] = "J"');
		expect(lastLine(code)).toBe("TypeError: 'str' object does not support item assignment");
		expect(runProgram(code).error!.traceback).toContain('greeting[0] = "J"');
	});

	it('TryThis: index 5 of Jello', () => {
		expect(lastLine(`${specs.greeting.code}\nprint(greeting[5])`)).toBe(
			'IndexError: string index out of range'
		);
	});

	it('mistakes', () => {
		const code = 'code = "KB-4711-X"\n';
		expect(runProgram(`${code}print(code[1], code[0])`).stdout).toBe('B K\n');
		expect(lastLine(`${code}code[9]`)).toBe('IndexError: string index out of range');
		expect(lastLine(`${code}code[-10]`)).toBe('IndexError: string index out of range');
		expect(lastLine(`${code}code[0] = "X"`)).toBe(
			"TypeError: 'str' object does not support item assignment"
		);
		expect(runProgram(`${code}print("X" + code[1:])`).stdout).toBe('XB-4711-X\n');
		expect(lastLine('"item " + 5')).toBe('TypeError: can only concatenate str (not "int") to str');
		expect(runProgram('print("item " + str(5))').stdout).toBe('item 5\n');
	});
});
