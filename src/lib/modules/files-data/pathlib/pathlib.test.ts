import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import files from './files.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string, f?: Record<string, string>) =>
	runProgram(code, { files: f }).error!.traceback.trimEnd().split('\n').at(-1)!;

describe('files-data/pathlib step-through', () => {
	const steps = traces.traces.total.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	const obj = (i: number, name: string) =>
		steps[i]!.heap.find((o) => o.id === ref(i, name)) as HeapObject & { repr: string };
	const val = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'repr' in v ? v.repr : null;
	};

	it('has eleven steps', () => {
		expect(steps).toHaveLength(11);
	});

	it('path is a PosixPath object, one per round, in sorted order', () => {
		expect(obj(3, 'path')).toMatchObject({ repr: "PosixPath('logs/monday.txt')" });
		expect(obj(6, 'path')).toMatchObject({ repr: "PosixPath('logs/tuesday.txt')" });
	});

	it('text ends with a newline and total grows', () => {
		expect(val(4, 'text')).toBe("'4200\\n'");
		expect(val(5, 'total')).toBe('4200');
		expect(val(8, 'total')).toBe('10300');
		expect(steps.map((s) => s.out).join('')).toBe('10300\n');
	});
});

describe.skipIf(!hasVenvPython())('files-data/pathlib (Python in .venv)', () => {
	it('parts', () => {
		expect(runProgram(examples.parts).stdout).toBe(
			"logs/monday.txt\nPosixPath('logs/monday.txt')\nmonday.txt\nmonday .txt\nlogs\n"
		);
	});

	it('readwrite: exists, read, write returns 5, replaces', () => {
		const r = runProgram(examples.readwrite, { files: files.steps });
		expect(r.stdout).toBe('True True\n4200\nFalse\n5\nTrue\n');
		expect(r.files['logs/friday.txt']).toBe('5100\n');
	});

	it('listing: sorted iterdir and glob, open with a Path', () => {
		expect(runProgram(examples.listing, { files: files.steps }).stdout).toBe(
			"logs/monday.txt\nlogs/notes.md\nlogs/tuesday.txt\n[PosixPath('logs/monday.txt'), PosixPath('logs/tuesday.txt')]\n4200\n"
		);
	});

	it('mkdir twice with exist_ok', () => {
		const r = runProgram(examples.mkdir);
		expect(r.error).toBeNull();
		expect(r.stdout).toBe('reports/week.txt\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict, { files: files.steps }).stdout).toBe("['notes']\n3\n");
	});

	it('the total trace', () => {
		expect(runProgram(specs.total.code, { files: files.steps }).stdout).toBe('10300\n');
	});

	it('TryThis: everything, and t*', () => {
		const all = specs.total.code.replace('"*.txt"', '"*"');
		expect(lastLine(all, files.steps)).toMatch(/^ValueError: invalid literal for int\(\)/);
		const t = specs.total.code.replace('"*.txt"', '"t*"');
		expect(runProgram(t, { files: files.steps }).stdout).toBe('6100\n');
	});

	it('mistakes', () => {
		expect(lastLine('"logs" / "monday.txt"')).toBe(
			"TypeError: unsupported operand type(s) for /: 'str' and 'str'"
		);
		const head = 'from pathlib import Path\n';
		expect(lastLine(`${head}Path("logs/monday.txt").read_text(encoding="utf-8")`)).toMatch(
			/^FileNotFoundError:/
		);
		expect(lastLine(`${head}Path("logs").read_text(encoding="utf-8")`, files.steps)).toMatch(
			/^IsADirectoryError:/
		);
		expect(lastLine(`${head}Path("logs").mkdir()`, files.steps)).toMatch(/^FileExistsError:/);
		expect(
			runProgram(`${head}Path("logs").mkdir(exist_ok=True)`, { files: files.steps }).error
		).toBeNull();
		expect(
			runProgram(`${head}Path("a/b").mkdir(parents=True)\nprint(Path("a").is_dir())`).stdout
		).toBe('True\n');
		expect(runProgram('print(int("4200\\n"))').stdout).toBe('4200\n');
	});
});
