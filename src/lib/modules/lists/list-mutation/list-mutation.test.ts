import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, traceSnippets } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe('lists/list-mutation step-through', () => {
	const steps = traces.traces.playlist.steps as TraceStep[];
	const ref = (i: number, frame: number, name: string) => {
		const v = steps[i]!.frames[frame]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const items = (i: number, id: number) =>
		(
			steps[i]!.heap.find((o) => o.id === id) as HeapObject & { items: { repr: string }[] }
		).items.map((x) => x.repr);
	const lists = (i: number) => steps[i]!.heap.filter((o) => o.kind === 'list');

	it('after alias = playlist there is one list with two names', () => {
		expect(ref(2, 0, 'playlist')).not.toBeNull();
		expect(ref(2, 0, 'alias')).toBe(ref(2, 0, 'playlist'));
		expect(lists(2)).toHaveLength(1);
	});

	it('append through alias shows through playlist', () => {
		const id = ref(3, 0, 'playlist')!;
		expect(items(2, id)).toEqual(["'intro'", "'song'"]);
		expect(items(3, id)).toEqual(["'intro'", "'song'", "'outro'"]);
	});

	it('copy creates a second list with a different id', () => {
		expect(lists(5)).toHaveLength(2);
		expect(ref(5, 0, 'saved')).not.toBeNull();
		expect(ref(5, 0, 'saved')).not.toBe(ref(5, 0, 'playlist'));
		expect(ref(5, 0, 'alias')).toBe(ref(5, 0, 'playlist'));
	});

	it('item assignment changes the first list only', () => {
		const id = ref(7, 0, 'playlist')!;
		const saved = ref(7, 0, 'saved')!;
		expect(items(7, id)).toEqual(["'opener'", "'song'", "'outro'"]);
		expect(items(7, saved)).toEqual(["'intro'", "'song'", "'outro'"]);
	});

	it('alias sees the item assignment too', () => {
		const id = ref(9, 0, 'alias')!;
		expect(id).toBe(ref(9, 0, 'playlist'));
		expect(items(9, id)).toEqual(["'opener'", "'song'", "'outro'"]);
	});

	it('prints what the text says', () => {
		expect(steps.map((s) => s.out).join('')).toBe(
			"['intro', 'song', 'outro']\n['intro', 'song', 'outro']\n['opener', 'song', 'outro']\n" +
				"['opener', 'song', 'outro']\n"
		);
	});
});

describe.skipIf(!hasVenvPython())('lists/list-mutation (Python in .venv)', () => {
	it('methods: the list and the popped items', () => {
		expect(runProgram(examples.methods).stdout).toBe("['wash', 'sleep', 'walk']\nnap stretch\n");
	});

	it('methods: the intermediate lists the text names', () => {
		const upTo = (n: number) =>
			runProgram(`${examples.methods.split('\n').slice(0, n).join('\n')}\nprint(tasks)`).stdout;
		expect(upTo(2)).toBe("['wash', 'bake', 'read']\n");
		expect(upTo(3)).toBe("['wash', 'bake', 'read', 'sleep']\n");
	});

	it('Predict: b is another name for a, c is a copy', () => {
		expect(runProgram(examples.predict).stdout).toBe('[1, 2, 3, 4]\n[1, 2, 3]\n');
	});

	it('trace code prints what the text says (also with a copy instead of an alias)', () => {
		expect(runProgram(specs.playlist.code).stdout).toBe(
			"['intro', 'song', 'outro']\n['intro', 'song', 'outro']\n['opener', 'song', 'outro']\n" +
				"['opener', 'song', 'outro']\n"
		);
		const [trace] = traceSnippets([
			{
				...specs.playlist,
				code: specs.playlist.code.replace('alias = playlist', 'alias = playlist.copy()')
			}
		]);
		expect(
			trace!.steps
				.map((s) => s.out)
				.join('')!
				.split('\n')[0]
		).toBe("['intro', 'song']");
		expect(trace!.steps[2]!.heap.filter((o) => o.kind === 'list')).toHaveLength(2);
	});

	it('TryThis: alias = alias + [...] re-points alias and leaves playlist alone', () => {
		const code = specs.playlist.code.replace('alias.append("outro")', 'alias = alias + ["outro"]');
		expect(runProgram(code).stdout.split('\n')[0]).toBe("['intro', 'song']");
	});

	it('copies: copy(), list() and [:] build new lists, = does not', () => {
		const out = runProgram(
			[
				'a = [1, 2]',
				'print(a.copy() is a, list(a) is a, a[:] is a, a.copy() == a, list(a) == a, a[:] == a)',
				'b = a',
				'print(b is a)'
			].join('\n')
		).stdout;
		expect(out).toBe('False False False True True True\nTrue\n');
	});

	it('mutating methods return None', () => {
		expect(runProgram('items = [1, 2]\nitems = items.append(3)\nprint(items)').stdout).toBe(
			'None\n'
		);
	});

	it('looping while removing skips items', () => {
		const code = 'items = [1, 2, 3, 4]\nfor item in items:\n    items.remove(item)\nprint(items)';
		expect(runProgram(code).stdout).toBe('[2, 4]\n');
		const fixed =
			'items = [1, 2, 3, 4]\nfor item in items[:]:\n    items.remove(item)\nprint(items)';
		expect(runProgram(fixed).stdout).toBe('[]\n');
	});

	it('mistakes: remove, pop, assignment and del out of range', () => {
		expect(lastLine('[1].remove(2)')).toBe('ValueError: list.remove(x): x not in list');
		expect(lastLine('[].pop()')).toBe('IndexError: pop from empty list');
		expect(lastLine('[1].pop(5)')).toBe('IndexError: pop index out of range');
		expect(lastLine('items = [1]\nitems[3] = 0')).toBe(
			'IndexError: list assignment index out of range'
		);
		expect(lastLine('items = [1]\ndel items[2]')).toBe(
			'IndexError: list assignment index out of range'
		);
	});
});
