import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('collections/dict-iteration step-through', () => {
	const steps = traces.traces.counting.steps as TraceStep[];
	const entries = (i: number) =>
		(
			steps[i]!.heap.find((o) => o.kind === 'dict') as
				(HeapObject & { entries: { 0: { repr: string }; 1: { repr: string } }[] }) | undefined
		)?.entries.map((e) => `${e[0].repr}: ${e[1].repr}`);

	it('counts = {} is an empty dictionary', () => {
		expect(entries(2)).toEqual([]);
	});

	it('the first apple adds an entry', () => {
		expect(entries(3)).toEqual([]);
		expect(entries(4)).toEqual(["'apple': 1"]);
	});

	it('banana is new and comes second', () => {
		expect(entries(6)).toEqual(["'apple': 1", "'banana': 1"]);
	});

	it('the second apple changes the value of the same key', () => {
		expect(entries(7)).toEqual(["'apple': 1", "'banana': 1"]);
		expect(entries(8)).toEqual(["'apple': 2", "'banana': 1"]);
		expect(steps[8]!.heap.filter((o) => o.kind === 'dict')).toHaveLength(1);
	});

	it('cherry adds a third entry, the last apple raises the count to 3', () => {
		expect(entries(10)).toEqual(["'apple': 2", "'banana': 1", "'cherry': 1"]);
		expect(entries(12)).toEqual(["'apple': 3", "'banana': 1", "'cherry': 1"]);
	});

	it('prints what the text says', () => {
		expect(steps.map((s) => s.out).join('')).toBe("{'apple': 3, 'banana': 1, 'cherry': 1}\n");
	});
});

describe.skipIf(!hasVenvPython())('collections/dict-iteration (Python in .venv)', () => {
	it('the if/else count prints the same dictionary as get', () => {
		const expected = "{'apple': 3, 'banana': 1, 'cherry': 1}\n";
		expect(runProgram(examples.ifelse).stdout).toBe(expected);
		expect(runProgram(specs.counting.code).stdout).toBe(expected);
	});

	it('TryThis: counting the letters of "banana"', () => {
		const code = specs.counting.code.replace(/^votes = .*$/m, 'votes = "banana"');
		expect(runProgram(code).stdout).toBe("{'b': 1, 'a': 3, 'n': 2}\n");
	});

	it('TryThis: counts[vote] + 1 raises KeyError on the first vote', () => {
		const code = specs.counting.code.replace('counts.get(vote, 0)', 'counts[vote]');
		expect(lastLine(code)).toBe("KeyError: 'apple'");
	});

	it('loops: keys, values, pairs, sorted keys', () => {
		expect(runProgram(examples.loops).stdout).toBe(
			'Cleo\nAna\nBen\n82\n90\n75\nCleo 82\nAna 90\nBen 75\nAna\nBen\nCleo\n'
		);
	});

	it('build: the squares', () => {
		expect(runProgram(examples.build).stdout).toBe('{1: 1, 2: 4, 3: 9}\n');
	});

	it('Predict: the total and the empty shelf', () => {
		expect(runProgram(examples.predict).stdout).toBe('8\nfig\n');
	});

	it('mistake: a loop over a dictionary gives only keys', () => {
		expect(runProgram('scores = {"Ana": 90}\nfor x in scores:\n    print(x)').stdout).toBe('Ana\n');
	});

	it('mistake: changing the size while looping', () => {
		expect(lastLine('d = {"a": 1}\nfor k in d:\n    d[k + "x"] = 1')).toBe(
			'RuntimeError: dictionary changed size during iteration'
		);
		expect(lastLine('d = {"a": 1, "b": 2}\nfor k in d:\n    del d[k]')).toBe(
			'RuntimeError: dictionary changed size during iteration'
		);
	});

	it('fix: looping over list(prices) keeps only tea', () => {
		expect(runProgram(examples.fix).stdout).toBe("{'tea': 3}\n");
	});
});
