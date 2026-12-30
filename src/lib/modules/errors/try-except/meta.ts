import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'try and except', de: 'try und except' },
	summary: {
		en: 'Catch an error you expect, such as text that is not a number: the try block runs, and if it fails, the except block takes over and the program goes on.',
		de: 'Fange einen Fehler ab, mit dem du rechnest, etwa Text, der keine Zahl ist: Der try-Block läuft, und wenn er scheitert, übernimmt der except-Block und das Programm läuft weiter.'
	},
	docs: [
		'tutorial:handling-exceptions',
		'reference:try',
		'ValueError',
		'ZeroDivisionError',
		'int',
		'input',
		'exceptions',
		'str.isdigit',
		'glossary:eafp',
		'glossary:lbyl',
		'IndentationError'
	],
	related: [
		'errors/exceptions-intro',
		'errors/exception-hierarchy',
		'errors/defensive-input',
		'start/reading-error-messages',
		'text/text-checks'
	]
} satisfies ModuleMetaInput;
