import { describe, expect, it } from 'vitest';
import { PYTHON_DOCS, docHref, docLabel, importedModules, isApi } from './python.ts';

describe('Python docs links', () => {
	it('builds URLs below docs.python.org/3 and labels API pages as code', () => {
		expect(docHref('print')).toBe(`${PYTHON_DOCS}library/functions.html#print`);
		expect(docLabel('print')).toBe('print()');
		expect(isApi('print')).toBe(true);
		expect(isApi('tutorial:errors')).toBe(false);
	});

	it('finds the modules a snippet imports, not those in comments or strings after #', () => {
		const code = [
			'import math',
			'import os.path, json as j',
			'from pathlib import Path',
			'from collections.abc import Iterable',
			'# import random',
			'print("import nothing")'
		].join('\n');
		expect(importedModules(code)).toEqual(['collections', 'json', 'math', 'os', 'pathlib']);
	});
});
