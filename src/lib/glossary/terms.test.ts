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
});
