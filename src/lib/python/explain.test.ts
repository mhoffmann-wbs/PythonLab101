import { describe, expect, it } from 'vitest';
import { langs } from '#lib/i18n/langs.ts';
import { TIMEOUT_TYPE, explainError } from './explain.ts';
import { hasVenvPython, runPrograms } from './testing.ts';

// The error messages come from real Python (CPython 3.14, the version Pyodide runs).
const CASES: [key: string, code: string, files?: Record<string, string>][] = [
	['missing-colon', 'if True\n    pass'],
	['unclosed-bracket', 'print("hi"'],
	['unterminated-string', 'print("hi)'],
	['assign-vs-compare', 'x = 1\nif x = 1:\n    pass'],
	['cannot-assign', '5 = x'],
	['invalid-syntax', 'class = 3'],
	['expected-indent', 'if True:\nprint(1)'],
	['unexpected-indent', 'x = 1\n    y = 2'],
	['unindent-mismatch', 'if True:\n        x = 1\n    y = 2'],
	['concat-str', 'print("Age: " + 30)'],
	['unsupported-operand', 'print("3" - 1)'],
	['missing-argument', 'def f(a, b):\n    pass\nf(1)'],
	['too-many-arguments', 'def f(a):\n    pass\nf(1, 2)'],
	['not-callable', 'total = 5\ntotal()'],
	['item-assignment', 's = "cat"\ns[0] = "b"'],
	['none-subscript', 'nums = [3, 1].sort()\nprint(nums[0])'],
	['not-supported-between', 'print(3 < "4")'],
	['invalid-literal', 'int("ten")'],
	['float-conversion', 'float("3,5")'],
	['unpack', 'a, b = 1, 2, 3'],
	['not-in-list', '[1, 2].index(5)'],
	['name-not-defined', 'print(scroe)'],
	['unbound-local', 'n = 1\ndef f():\n    n += 1\nf()'],
	['index-out-of-range', 'print([1, 2][2])'],
	['key-missing', 'print({"a": 1}["b"])'],
	['zero-division', 'print(1 // 0)'],
	['none-attribute', 'x = None\nx.append(1)'],
	['no-attribute', '[].push(1)'],
	['file-not-found', 'open("missing.txt")'],
	['eof', 'input()'],
	['recursion', 'def f():\n    return f()\nf()'],
	['missing-self', 'class Dog:\n    def bark():\n        pass\nDog().bark()'],
	['module-attribute', 'import math\nmath.squareroot(4)'],
	['module-not-found', 'import shopping_cart'],
	[
		'circular-import',
		'import a',
		{
			'a.py': 'from b import g\ndef f():\n    pass\n',
			'b.py': 'from a import f\ndef g():\n    pass\n'
		}
	],
	['cannot-import-name', 'from prices import TAX', { 'prices.py': 'TEA = 3\n' }],
	['file-exists', 'open("notes.txt", "x")', { 'notes.txt': '' }],
	['unicode-encode', '"€".encode("ascii")'],
	['assertion', 'assert 1 > 2, "one is not bigger"']
];

describe.skipIf(!hasVenvPython())('explainError', () => {
	const results = runPrograms(CASES.map(([, code, files]) => ({ code, files })));

	it.each(CASES.map(([key], i) => [key, i] as const))('explains %s', (key, i) => {
		const { error } = results[i]!;
		expect(error).not.toBeNull();
		for (const lang of langs) {
			const explanation = explainError(error!, lang);
			expect(explanation.key).toBe(key);
			expect(explanation.text).not.toMatch(/undefined/);
		}
	});
});

describe('explainError without Python', () => {
	it('explains a timeout and falls back for unknown errors', () => {
		const timeout = { type: TIMEOUT_TYPE, message: '', line: null, traceback: '' };
		expect(explainError(timeout, 'de').key).toBe('timeout');
		const other = { type: 'OverflowError', message: 'big', line: 1, traceback: '' };
		expect(explainError(other, 'en')).toMatchObject({ key: 'generic', title: 'OverflowError' });
	});
});
