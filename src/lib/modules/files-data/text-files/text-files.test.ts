import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import files from './files.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string, f: Record<string, string> = {}) =>
	runProgram(code, { files: f }).error!.traceback.trimEnd().split('\n').at(-1);
const out = (code: string, f: Record<string, string> = files.shopping) =>
	runProgram(code, { files: f }).stdout;

describe('files-data/text-files step-through', () => {
	const steps = traces.traces.lines.steps as TraceStep[];
	const globals = (i: number) => steps[i]!.frames[0]!.vars;

	it('has thirteen steps', () => {
		expect(steps).toHaveLength(13);
	});

	it('the file object is in memory and f points at it', () => {
		const v = globals(2).find((b) => b.name === 'f')!.value;
		const o = steps[2]!.heap.find((h) => 'ref' in v && h.id === v.ref) as HeapObject & {
			repr: string;
		};
		expect(o.repr).toContain("<_io.TextIOWrapper name='shopping.txt' mode='r' encoding='");
	});

	it('line keeps its newline, items gets the stripped strings', () => {
		const line = (i: number) => globals(i).find((b) => b.name === 'line')!.value;
		expect(line(3)).toMatchObject({ repr: "'milk\\n'", type: 'str' });
		expect(line(5)).toMatchObject({ repr: "'eggs\\n'" });
		const list = steps[6]!.heap.find((h) => h.kind === 'list') as HeapObject & {
			items: { repr: string }[];
		};
		expect(list.items.map((i) => i.repr)).toEqual(["'milk'", "'eggs'"]);
	});

	it('the with block ends (line 2) before the prints', () => {
		expect(steps[9]!.line).toBe(2);
		expect(steps[10]!.line).toBe(5);
	});

	it('output', () => {
		expect(out(specs.lines.code)).toBe("['milk', 'eggs', 'flour']\nTrue\n");
		expect(steps[11]!.out).toBe("['milk', 'eggs', 'flour']\n");
		expect(steps[12]!.out).toBe('True\n');
	});

	it('TryThis: without strip, and with upper', () => {
		const raw = specs.lines.code.replace('line.strip()', 'line');
		expect(out(raw)).toBe("['milk\\n', 'eggs\\n', 'flour\\n']\nTrue\n");
		const up = specs.lines.code.replace('line.strip()', 'line.strip().upper()');
		expect(out(up)).toBe("['MILK', 'EGGS', 'FLOUR']\nTrue\n");
	});
});

describe('files-data/text-files text', () => {
	it('read: whole text, 16 characters, closed', () => {
		expect(out(examples.read)).toBe("'milk\\neggs\\nflour\\n'\n16\nTrue\n");
	});

	it('readlines keeps the newlines', () => {
		const code = 'with open("shopping.txt", encoding="utf-8") as f:\n    print(f.readlines())';
		expect(out(code)).toBe("['milk\\n', 'eggs\\n', 'flour\\n']\n");
	});

	it('rstrip("\\n") and strip give the same here', () => {
		const code =
			'with open("shopping.txt", encoding="utf-8") as f:\n    print([x.rstrip("\\n") for x in f])';
		expect(out(code)).toBe("['milk', 'eggs', 'flour']\n");
	});

	it('write: count, nothing printed by a bare write, files after the run', () => {
		const r = runProgram(examples.write);
		expect(r.stdout).toBe("5\n'first\\nsecond\\n'\n");
		expect(r.files['log.txt']).toBe('first\nsecond\n');
	});

	it('mode "w" empties an existing file, "a" keeps it', () => {
		const w = runProgram('open("shopping.txt", "w", encoding="utf-8").close()', {
			files: files.shopping
		});
		expect(w.files['shopping.txt']).toBe('');
		const a = runProgram(
			'with open("shopping.txt", "a", encoding="utf-8") as f:\n    f.write("jam\\n")',
			{
				files: files.shopping
			}
		);
		expect(a.files['shopping.txt']).toBe('milk\neggs\nflour\njam\n');
		const w2 = runProgram('with open("new.txt", "w", encoding="utf-8") as f:\n    pass');
		expect(w2.files['new.txt']).toBe('');
	});

	it('missing file: message and caught', () => {
		expect(lastLine('open("missing.txt", encoding="utf-8")')).toBe(
			"FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt'"
		);
		expect(out(examples.missing, {})).toBe(
			"Could not read: [Errno 2] No such file or directory: 'missing.txt'\n"
		);
	});

	it('Predict output', () => {
		expect(out(examples.predict)).toBe("16 0\n''\n");
	});

	it('mistakes', () => {
		expect(
			out(
				'with open("a.txt", "w", encoding="utf-8") as f:\n    f.write("milk")\n    f.write("eggs")\n',
				{}
			)
		).toBe('');
		const joined = runProgram(
			'with open("a.txt", "w", encoding="utf-8") as f:\n    f.write("milk")\n    f.write("eggs")\n'
		);
		expect(joined.files['a.txt']).toBe('milkeggs');
		expect(
			out(
				'with open("shopping.txt", encoding="utf-8") as f:\n    for line in f:\n        print(line == "milk", line.strip() == "milk")\n        break'
			)
		).toBe('False True\n');
		expect(
			lastLine(
				'with open("shopping.txt", encoding="utf-8") as f:\n    pass\nf.read()',
				files.shopping
			)
		).toBe('ValueError: I/O operation on closed file.');
	});

	it('a script with a bare f.write prints nothing', () => {
		expect(out('with open("x.txt", "w", encoding="utf-8") as f:\n    f.write("hi")', {})).toBe('');
	});

	it('has the CPython the tests need', () => {
		expect(hasVenvPython()).toBeTypeOf('boolean');
	});
});
