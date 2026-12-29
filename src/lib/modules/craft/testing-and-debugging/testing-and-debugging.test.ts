import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis
// tasks. unittest writes its report to stderr; the panel shows stdout and stderr in one box.
const TIME = /^Ran (\d+) tests? in \d+\.\d{3}s$/m;
const lines = (text: string) => text.split('\n');

describe.skipIf(!hasVenvPython())('craft/testing-and-debugging (Python in .venv)', () => {
	it('buggy word_count: the third assert fails on line 7 with no message', () => {
		const r = runProgram(examples.buggy);
		expect(r.stdout).toBe('');
		expect(r.error!.type).toBe('AssertionError');
		expect(r.error!.line).toBe(7);
		expect(r.error!.traceback).toContain('assert word_count("") == 0');
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe('AssertionError');
		// the cause: an empty text has no space, so the count is 0 + 1
		expect(runProgram('print("".count(" ") + 1)').stdout).toBe('1\n');
	});

	it('fixed word_count: all five checks pass', () => {
		const r = runProgram(examples.fixed);
		expect(r.error).toBeNull();
		expect(r.stdout).toBe('All checks passed\n');
		expect(runProgram('print("".split(), "a  b".split())').stdout).toBe("[] ['a', 'b']\n");
	});

	it('unittest: four tests, alphabetical order, ok each, then the time and OK', () => {
		const r = runProgram(examples.suite);
		expect(r.error).toBeNull();
		expect(r.stdout).toBe('');
		const out = lines(r.stderr);
		expect(out.slice(0, 4)).toEqual([
			'test_empty (__main__.WordCountTest.test_empty) ... ok',
			'test_extra_spaces (__main__.WordCountTest.test_extra_spaces) ... ok',
			'test_not_text (__main__.WordCountTest.test_not_text) ... ok',
			'test_words (__main__.WordCountTest.test_words) ... ok'
		]);
		expect(r.stderr).toMatch(TIME);
		expect(out.at(-2)).toBe('OK');
		expect(runProgram('5 .split').error!.message).toContain(
			"'int' object has no attribute 'split'"
		);
	});

	it('unittest.main() exits quietly after the report, as in a terminal', () => {
		const r = runProgram(`${examples.suite}
print("after")`);
		expect(r.error).toBeNull();
		expect(r.stdout).toBe('');
		expect(lines(r.stderr).at(-2)).toBe('OK');
	});

	it('the faulty function fails two tests with the compared values', () => {
		const code = examples.suite.replace('len(text.split())', 'text.count(" ") + 1');
		const r = runProgram(code);
		expect(r.stderr).toContain('test_empty (__main__.WordCountTest.test_empty) ... FAIL');
		expect(r.stderr).toContain(
			'test_extra_spaces (__main__.WordCountTest.test_extra_spaces) ... FAIL'
		);
		expect(r.stderr).toContain('test_not_text (__main__.WordCountTest.test_not_text) ... ok');
		expect(r.stderr).toContain('AssertionError: 1 != 0');
		expect(r.stderr).toContain('AssertionError: 3 != 2');
		expect(r.stderr).toMatch(/^Ran 4 tests in /m);
		expect(lines(r.stderr).at(-2)).toBe('FAILED (failures=2)');
	});

	it('TryThis: a fifth test makes it Ran 5 tests', () => {
		const code = examples.suite.replace(
			'    def test_not_text',
			'    def test_one_word(self):\n        self.assertEqual(word_count("hello"), 1)\n\n    def test_not_text'
		);
		const r = runProgram(code);
		expect(r.stderr).toMatch(/^Ran 5 tests in /m);
		expect(lines(r.stderr).at(-2)).toBe('OK');
	});

	it('mistakes: a method without the test prefix is never run, nor does it fail', () => {
		const code = examples.suite
			.replace('def test_empty', 'def check_empty')
			.replace('word_count(""), 0', 'word_count(""), 99');
		const r = runProgram(code);
		expect(r.stderr).toMatch(/^Ran 3 tests in /m);
		expect(lines(r.stderr).at(-2)).toBe('OK');
	});

	it('debug panel: total starts at 4, the loop skips the first price', () => {
		const r = runProgram(examples.debug);
		expect(r.stdout).toBe('i=1 total=4\ni=2 total=10\n3.3333333333333335\n');
	});

	it('TryThis: range(len(prices)) gives 4.0', () => {
		const code = examples.debug.replace('range(1, len(prices))', 'range(len(prices))');
		expect(runProgram(code).stdout).toBe('i=0 total=2\ni=1 total=6\ni=2 total=12\n4.0\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('n=3 total=3\nn=5 total=8\ntotal * 2=16\n');
	});
});
