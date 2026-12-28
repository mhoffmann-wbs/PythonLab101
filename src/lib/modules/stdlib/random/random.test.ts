import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('stdlib/random step-through', () => {
	const steps = traces.traces.raffle.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const items = (i: number, id: number) =>
		(steps[i]!.heap.find((o) => o.id === id) as unknown as { items: { repr: string }[] }).items.map(
			(x) => x.repr
		);

	it('has ten steps', () => {
		expect(steps).toHaveLength(10);
	});

	it('the module is an object reached through the name random', () => {
		expect(steps[2]!.heap.find((o) => o.id === ref(2, 'random'))!.kind).toBe('module');
	});

	it('queue is a second name for the one list', () => {
		const id = ref(4, 'names')!;
		expect(ref(4, 'queue')).toBe(id);
		expect(steps[4]!.heap.filter((o) => o.kind === 'list')).toHaveLength(1);
		expect(items(4, id)).toEqual(["'Ana'", "'Ben'", "'Cleo'", "'Dev'"]);
	});

	it('shuffle reorders the same list, both names see it, result is None', () => {
		const id = ref(4, 'names')!;
		expect(ref(5, 'names')).toBe(id);
		expect(ref(5, 'queue')).toBe(id);
		expect(steps[5]!.heap.filter((o) => o.kind === 'list')).toHaveLength(1);
		expect(items(5, id)).toEqual(["'Dev'", "'Ben'", "'Ana'", "'Cleo'"]);
		const result = steps[5]!.frames[0]!.vars.find((b) => b.name === 'result')!.value;
		expect(result).toMatchObject({ repr: 'None' });
	});

	it('output and winner', () => {
		expect(steps.map((s) => s.out).join('')).toBe("None\n['Dev', 'Ben', 'Ana', 'Cleo']\nDev\n");
	});
});

describe.skipIf(!hasVenvPython())('stdlib/random (Python in .venv)', () => {
	it('basics: the output the text states', () => {
		expect(runProgram(examples.basics).stdout).toBe(
			"3 2 4\n0.6509344730398537\nAna\n['Ana', 'Ben']\n"
		);
	});

	it('the same seed gives the same sequence twice, in a program and across runs', () => {
		expect(runProgram(examples.repeat).stdout).toBe('3 2 4\n3 2 4\n');
		expect(runProgram(examples.basics).stdout).toBe(runProgram(examples.basics).stdout);
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('True\n6 6\n');
	});

	it('randint includes both ends, random() is below 1, sample has no repeats and keeps the list', () => {
		const code = `import random
random.seed(1)
rolls = [random.randint(1, 6) for _ in range(200)]
print(min(rolls), max(rolls))
print(all(0.0 <= random.random() < 1.0 for _ in range(200)))
names = ["Ana", "Ben", "Cleo", "Dev"]
picked = random.sample(names, 4)
print(len(set(picked)), sorted(picked) == sorted(names), names)`;
		expect(runProgram(code).stdout).toBe("1 6\nTrue\n4 True ['Ana', 'Ben', 'Cleo', 'Dev']\n");
	});

	it('TryThis: seed 8 gives the stated order and winner', () => {
		const code = specs.raffle.code.replace('random.seed(7)', 'random.seed(8)');
		expect(runProgram(code).stdout).toBe("None\n['Ana', 'Cleo', 'Dev', 'Ben']\nCleo\n");
	});

	it('TryThis: sampling five of four names stops with ValueError', () => {
		expect(lastLine(`${specs.raffle.code}\nprint(random.sample(names, 5))`)).toBe(
			'ValueError: Sample larger than population or is negative'
		);
	});

	it('mistakes: assigned shuffle, randint order, empty choice', () => {
		expect(
			runProgram(
				'import random\nnames = ["Ana", "Ben"]\nnames = random.shuffle(names)\nprint(names)'
			).stdout
		).toBe('None\n');
		expect(lastLine('import random\nrandom.randint(5, 1)')).toBe(
			'ValueError: empty range in randint(5, 1)'
		);
		expect(lastLine('import random\nrandom.choice([])')).toBe(
			'IndexError: Cannot choose from an empty sequence'
		);
	});
});
