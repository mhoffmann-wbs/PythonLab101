import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram, runPrograms } from './testing.ts';

// harness.py in CPython 3.14, as the browser runs it in Pyodide.
describe.skipIf(!hasVenvPython())('harness', () => {
	it('runs every program with fresh globals and a fresh working directory', () => {
		const [a, b] = runPrograms([
			{ code: 'x = 1\nopen("out.txt", "w").write("hi")\nprint(x)' },
			{ code: 'import os\nprint(sorted(os.listdir()))\nprint(x)' }
		]);
		expect(a).toMatchObject({ stdout: '1\n', error: null, files: { 'out.txt': 'hi' } });
		expect(b.stdout).toBe('[]\n');
		expect(b.error).toMatchObject({ type: 'NameError', line: 3 });
	});

	it('trims the traceback to main.py and the reader’s own modules', () => {
		const r = runProgram('import helper\nhelper.f()', {
			files: { 'helper.py': 'def f():\n    return 1 / 0\n' }
		});
		expect(r.error).toMatchObject({ type: 'ZeroDivisionError', line: 2 });
		expect(r.error!.traceback).toBe(
			'Traceback (most recent call last):\n' +
				'  File "main.py", line 2, in <module>\n    helper.f()\n    ~~~~~~~~^^\n' +
				'  File "helper.py", line 2, in f\n    return 1 / 0\n           ~~^~~\n' +
				'ZeroDivisionError: division by zero\n'
		);
	});

	it('shows chained exceptions as CPython does: the cause, or the one being handled', () => {
		const cause = runProgram(
			'try:\n    {}["tea"]\nexcept KeyError as error:\n    raise ValueError("no tea") from error'
		);
		expect(cause.error).toMatchObject({ type: 'ValueError', line: 4 });
		expect(cause.error!.traceback).toBe(
			'Traceback (most recent call last):\n' +
				'  File "main.py", line 2, in <module>\n    {}["tea"]\n    ~~^^^^^^^\n' +
				"KeyError: 'tea'\n" +
				'\nThe above exception was the direct cause of the following exception:\n\n' +
				'Traceback (most recent call last):\n' +
				'  File "main.py", line 4, in <module>\n' +
				'    raise ValueError("no tea") from error\n' +
				'ValueError: no tea\n'
		);
		const context = runProgram('try:\n    1 / 0\nexcept ZeroDivisionError:\n    print(nothing)');
		expect(context.error!.traceback).toContain(
			'ZeroDivisionError: division by zero\n' +
				'\nDuring handling of the above exception, another exception occurred:\n\n'
		);
		expect(context.error!.traceback).toMatch(/NameError: name 'nothing' is not defined\n$/);
	});

	it('leaves out a chained exception after from None, or one only inside a library', () => {
		const none = runProgram(
			'try:\n    1 / 0\nexcept ZeroDivisionError:\n    raise ValueError("x") from None'
		);
		expect(none.error!.traceback).not.toContain('ZeroDivisionError');
		const library = runProgram('import json\njson.loads("{")');
		expect(library.error!.traceback.match(/Traceback/g)).toHaveLength(1);
	});

	it('imports the reader’s modules afresh in every run', () => {
		const [a, b] = runPrograms([
			{ code: 'import helper\nprint(helper.N)', files: { 'helper.py': 'N = 1\n' } },
			{ code: 'import helper\nprint(helper.N)', files: { 'helper.py': 'N = 2\n' } }
		]);
		expect([a.stdout, b.stdout]).toEqual(['1\n', '2\n']);
	});

	it('runs the program as the module __main__ with argv ["main.py"], as a terminal does', () => {
		const [own, after] = runPrograms([
			{
				code: 'import sys\nx = 5\nprint(sys.modules["__main__"].x, sys.argv)',
				scope: 'cells'
			},
			{ code: 'import sys\nprint(hasattr(sys.modules["__main__"], "x"))' }
		]);
		expect(own!.stdout).toBe("5 ['main.py']\n");
		expect(after!.stdout).toBe('False\n');
		const tests = runPrograms([
			{
				code: 'import unittest\n\n\nclass T(unittest.TestCase):\n    def test_a(self):\n        pass\n\n\nunittest.main()\nprint("no")'
			}
		])[0]!;
		expect(tests.error).toBeNull();
		expect(tests.stdout).toBe('');
		expect(tests.stderr).toMatch(/^Ran 1 test in .*\n\nOK\n$/m);
	});

	it('reports a syntax error with its line, before anything runs', () => {
		const r = runProgram('print("a")\nprint("b"');
		expect(r.stdout).toBe('');
		expect(r.error).toMatchObject({ type: 'SyntaxError', line: 2 });
		expect(r.error!.traceback).toBe(
			'  File "main.py", line 2\n    print("b"\n         ^\nSyntaxError: \'(\' was never closed\n'
		);
	});

	it('reads input() from stdin and raises EOFError when it runs out', () => {
		const code = 'name = input("Name? ")\nprint("Hi", name)\ninput()';
		const r = runProgram(code, { stdin: 'Ada\n' });
		expect(r.stdout).toBe('Name? Ada\nHi Ada\n');
		expect(r.error).toMatchObject({ type: 'EOFError', line: 3 });
	});

	it('ends quietly at exit(), and exit is not among the globals', () => {
		const r = runProgram(
			'print(sorted(k for k in globals() if not k.startswith("__")))\nexit()\nprint("no")'
		);
		expect(r).toMatchObject({ stdout: '[]\n', error: null });
	});

	it('runs cells in a scope: variables carry over, the last expression is shown', () => {
		const [a, b, c, d] = runPrograms([
			{ code: 'x = 2\nx * 21', scope: 's', fresh: true, display: true },
			{ code: 'x + 1', scope: 's', display: true },
			{ code: 'x', scope: 'other', fresh: true, display: true },
			{ code: 'x', scope: 's', fresh: true, display: true }
		]);
		expect(a).toMatchObject({ stdout: '42\n', expr: 'x * 21', error: null });
		expect(b).toMatchObject({ stdout: '3\n', expr: 'x + 1' });
		expect(c.error).toMatchObject({ type: 'NameError' });
		expect(d.error).toMatchObject({ type: 'NameError' });
	});

	it('shows nothing for a last expression that is None, and none outside a scope', () => {
		const [a, b] = runPrograms([
			{ code: 'print("x")', scope: 's', fresh: true, display: true },
			{ code: '1 + 1' }
		]);
		expect(a).toMatchObject({ stdout: 'x\n', expr: 'print("x")' });
		expect(b).toMatchObject({ stdout: '', expr: null });
	});

	it('hands back matplotlib figures as PNGs; plt.show() draws nothing', () => {
		const r = runProgram(
			'import matplotlib.pyplot as plt\nplt.plot([1, 2, 3])\nplt.show()\nprint("done")'
		);
		expect(r).toMatchObject({ stdout: 'done\n', error: null });
		expect(r.images).toHaveLength(1);
		expect(r.images[0]!.startsWith('iVBORw0KGgo')).toBe(true);
	});
});
