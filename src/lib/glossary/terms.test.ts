import { describe, expect, it } from 'vitest';
import { hasVenvPython, runSnippet } from '#lib/python/testing.ts';
import { terms } from './terms.ts';

describe('glossary', () => {
	it('every term has both languages and links 1–3 modules', () => {
		expect(terms.length).toBeGreaterThan(0);
		for (const x of terms) {
			for (const lang of ['en', 'de'] as const) {
				expect(x.term[lang].trim(), `${x.id} term.${lang}`).not.toBe('');
				expect(x.definition[lang].trim(), `${x.id} definition.${lang}`).not.toBe('');
			}
			expect(x.modules.length, x.id).toBeGreaterThan(0);
			expect(x.modules.length, x.id).toBeLessThanOrEqual(3);
		}
	});
});

// The definitions' claims about Python, checked against CPython 3.14 in .venv.
describe.skipIf(!hasVenvPython())('glossary claims (Python in .venv)', () => {
	const py = (code: string) => runSnippet(code).trim();

	it('string: the quotes are not part of the text; both kinds make the same string', () => {
		expect(py(`print("like this", len("abc"), "abc" == 'abc')`)).toBe('like this 3 True');
	});

	it('comment: Python ignores everything after #', () => {
		expect(py('print(1)  # print(2)\n# print(3)')).toBe('1');
	});

	it('variable / assignment: a name keeps its value; assigning again moves only that name', () => {
		expect(
			py('price = 3\ntotal = price * 2\nother = price\nprice = 4\nprint(price, total, other)')
		).toBe('4 6 3');
	});

	it('object: every value has a type; two names can point to the same object', () => {
		expect(py('a = [1]\nb = a\nprint(a is b, type(3).__name__)')).toBe('True int');
	});

	it('type and type conversion: str, int, float; int("36"), float("3.5"), str(42)', () => {
		expect(py('print(type("36").__name__, type(36).__name__, type(3.5).__name__)')).toBe(
			'str int float'
		);
		expect(py('print(int("36") + 1, float("3.5"), str(42) + "!")')).toBe('37 3.5 42!');
	});

	it('input(): returns a string, even for digits', () => {
		expect(runSnippet('x = input("? ")\nprint(type(x).__name__)', { stdin: '36\n' })).toBe(
			'? str\n'
		);
	});
});
