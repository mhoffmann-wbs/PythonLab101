import { describe, expect, it } from 'vitest';
import { hasVenvPython, runPrograms } from '#lib/python/testing.ts';
import {
	addToHistory,
	fileNameProblem,
	filesAfterRun,
	MAX_FILE_CHARS,
	MAX_HISTORY,
	parseFiles,
	parseHistory,
	SAMPLE_FILES
} from './store.ts';

describe('history', () => {
	it('puts new code on top, moves repeats up, ignores blank code and keeps MAX_HISTORY', () => {
		let h = addToHistory([], ' a = 1 \n', true);
		h = addToHistory(h, 'b', false);
		h = addToHistory(h, 'a = 1', true);
		expect(h).toEqual([
			{ code: 'a = 1', ok: true },
			{ code: 'b', ok: false }
		]);
		expect(addToHistory(h, '  \n', true)).toBe(h);
		for (let i = 0; i < 60; i++) h = addToHistory(h, `x = ${i}`, true);
		expect(h.length).toBe(MAX_HISTORY);
	});

	it('reads only well-formed entries', () => {
		expect(parseHistory(null)).toEqual([]);
		expect(parseHistory('{')).toEqual([]);
		expect(parseHistory('[{"code":"x","ok":true},{"code":1},null]')).toEqual([
			{ code: 'x', ok: true }
		]);
	});
});

describe('files', () => {
	it('start with the samples, and keep an empty folder empty', () => {
		expect(parseFiles(null)).toEqual(SAMPLE_FILES);
		expect(parseFiles('nonsense')).toEqual(SAMPLE_FILES);
		expect(parseFiles('{}')).toEqual({});
		expect(parseFiles('{"a.txt":"x","../b":"y","c.txt":3}')).toEqual({ 'a.txt': 'x' });
	});

	it('check names', () => {
		expect(fileNameProblem('data/day 1.txt')).toBe('chars');
		expect(fileNameProblem('../up.txt')).toBe('chars');
		expect(fileNameProblem('/abs.txt')).toBe('chars');
		expect(fileNameProblem('')).toBe('empty');
		expect(fileNameProblem('main.py')).toBe('main');
		expect(fileNameProblem('a.txt', ['a.txt'])).toBe('exists');
		expect(fileNameProblem('logs/day_1.txt')).toBeNull();
	});

	it('after a run keep text files and name the ones left out', () => {
		expect(
			filesAfterRun({ 'a.txt': 'x', 'b.png': null, 'big.txt': 'y'.repeat(MAX_FILE_CHARS + 1) })
		).toEqual({ files: { 'a.txt': 'x' }, dropped: ['b.png', 'big.txt'] });
	});
});

describe.skipIf(!hasVenvPython())('files in the sandbox runs', () => {
	it('a cell reads the files, and what it writes comes back for the next cell', () => {
		const code =
			'with open("notes.txt") as f:\n    first = f.readline().strip()\nwith open("out/todo.txt", "w") as f:\n    f.write(first.upper())\nfirst';
		const [r] = runPrograms([
			{
				code: 'import os\nos.makedirs("out")\n' + code,
				files: SAMPLE_FILES,
				scope: 's',
				display: true
			}
		]);
		expect(r!.stdout).toBe("'buy milk'\n");
		const { files } = filesAfterRun(r!.files);
		expect(files).toEqual({ ...SAMPLE_FILES, 'out/todo.txt': 'BUY MILK' });
		const [again] = runPrograms([
			{ code: 'print(open("out/todo.txt").read())', files, scope: 's' }
		]);
		expect(again!.stdout).toBe('BUY MILK\n');
	});
});
