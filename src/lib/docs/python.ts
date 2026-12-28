// Links to the official Python documentation (docs.python.org). Every module links the docs for what it
// teaches (CLAUDE.md); build the URLs here, never by hand. Names are typed, so a link to an unknown page
// is a type error. `scripts/check_doc_links.mjs` checks that every page and anchor exists (network).

/** The docs of the current Python 3 release, in English. */
export const PYTHON_DOCS = 'https://docs.python.org/3/';

type Kind = 'api' | 'guide';

/**
 * Doc pages by name: [path below PYTHON_DOCS (with #anchor), label, kind]. `api` labels are shown as
 * code (`print()`, `math`), `guide` labels as text. Name a built-in function by its name, a standard
 * library module as `lib:<module>` (the registry test requires one for every module a snippet imports),
 * tutorial and reference pages by their section. Add a name when a module teaches it.
 */
export const pythonDocs = {
	// Built-in functions
	print: ['library/functions.html#print', 'print()', 'api'],
	input: ['library/functions.html#input', 'input()', 'api'],
	type: ['library/functions.html#type', 'type()', 'api'],
	int: ['library/functions.html#int', 'int()', 'api'],
	float: ['library/functions.html#float', 'float()', 'api'],
	str: ['library/stdtypes.html#str', 'str()', 'api'],
	bool: ['library/functions.html#bool', 'bool()', 'api'],
	len: ['library/functions.html#len', 'len()', 'api'],
	id: ['library/functions.html#id', 'id()', 'api'],
	// Built-in types
	'types:numeric': [
		'library/stdtypes.html#numeric-types-int-float-complex',
		'Numeric types',
		'guide'
	],
	'types:truth': ['library/stdtypes.html#truth-value-testing', 'Truth value testing', 'guide'],
	// Tutorial
	'tutorial:interpreter': ['tutorial/interpreter.html', 'Using the Python interpreter', 'guide'],
	'tutorial:introduction': [
		'tutorial/introduction.html',
		'An informal introduction to Python',
		'guide'
	],
	'tutorial:numbers': [
		'tutorial/introduction.html#numbers',
		'Using Python as a calculator',
		'guide'
	],
	'tutorial:strings': ['tutorial/introduction.html#text', 'Text', 'guide'],
	'tutorial:errors': ['tutorial/errors.html', 'Errors and exceptions', 'guide'],
	// Language reference
	'reference:objects': [
		'reference/datamodel.html#objects-values-and-types',
		'Objects, values and types',
		'guide'
	],
	'reference:assignment': [
		'reference/simple_stmts.html#assignment-statements',
		'Assignment statements',
		'guide'
	],
	'reference:naming': [
		'reference/executionmodel.html#naming-and-binding',
		'Naming and binding',
		'guide'
	],
	'reference:identifiers': [
		'reference/lexical_analysis.html#identifiers',
		'Identifiers and keywords',
		'guide'
	],
	'reference:comments': ['reference/lexical_analysis.html#comments', 'Comments', 'guide'],
	// Glossary
	glossary: ['glossary.html', 'Glossary', 'guide']
} as const satisfies Record<string, readonly [string, string, Kind]>;

export type PythonDoc = keyof typeof pythonDocs;

/** A module's doc links (`meta.ts` → `docs`), shown in the "Python documentation" box. */
export type DocRef = PythonDoc;

export function docHref(doc: PythonDoc): string {
	return PYTHON_DOCS + pythonDocs[doc][0];
}

export function docLabel(doc: PythonDoc): string {
	return pythonDocs[doc][1];
}

export function isApi(doc: PythonDoc): boolean {
	return pythonDocs[doc][2] === 'api';
}

/** Standard library modules a snippet imports (`import math`, `from pathlib import Path`). */
export function importedModules(code: string): string[] {
	const found = new Set<string>();
	const clean = code.replace(/#.*$/gm, '');
	for (const m of clean.matchAll(
		/^\s*import\s+([\w.]+(?:\s+as\s+\w+)?(?:\s*,\s*[\w.]+(?:\s+as\s+\w+)?)*)/gm
	))
		for (const part of m[1].split(',')) found.add(part.trim().split(/\s+/)[0].split('.')[0]);
	for (const m of clean.matchAll(/^\s*from\s+([\w.]+)\s+import\b/gm)) found.add(m[1].split('.')[0]);
	return [...found].sort();
}
