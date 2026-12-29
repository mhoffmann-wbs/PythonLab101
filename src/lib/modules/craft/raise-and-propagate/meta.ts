import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: {
		en: 'Raising exceptions and how they travel',
		de: 'Exceptions auslösen und wie sie wandern'
	},
	summary: {
		en: 'Your own function can find bad data and say so with raise. The exception leaves the function, then its caller, until a try statement catches it or the program stops.',
		de: 'Deine eigene Funktion kann schlechte Daten erkennen und das mit raise melden. Die Exception verlässt die Funktion und dann ihren Aufrufer, bis eine try-Anweisung sie abfängt oder das Programm stoppt.'
	},
	docs: [
		'reference:raise',
		'tutorial:raising',
		'tutorial:errors',
		'reference:try',
		'ValueError',
		'TypeError',
		'IndexError',
		'exceptions'
	],
	related: [
		'errors/try-except',
		'errors/exception-hierarchy',
		'errors/defensive-input',
		'functions/scope'
	]
} satisfies ModuleMetaInput;
