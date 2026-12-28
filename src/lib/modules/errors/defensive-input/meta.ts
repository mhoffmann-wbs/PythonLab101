import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Defensive input', de: 'Defensive Eingabe' },
	summary: {
		en: 'Write programs that survive bad input: ask until the answer is valid, give a clear result for bad data, and use assert to catch your own mistakes early.',
		de: 'Schreibe Programme, die schlechte Eingaben überstehen: frage, bis die Antwort stimmt, gib bei schlechten Daten ein klares Ergebnis zurück und fange mit assert eigene Fehler früh ab.'
	},
	docs: [
		'tutorial:handling-exceptions',
		'reference:assert',
		'AssertionError',
		'ValueError',
		'input',
		'int',
		'str.isdigit',
		'str.strip',
		'None',
		'reference:while',
		'reference:continue',
		'glossary:eafp',
		'glossary:lbyl'
	],
	related: [
		'errors/try-except',
		'errors/exceptions-intro',
		'errors/exception-hierarchy',
		'start/reading-error-messages',
		'text/text-checks'
	]
} satisfies ModuleMetaInput;
