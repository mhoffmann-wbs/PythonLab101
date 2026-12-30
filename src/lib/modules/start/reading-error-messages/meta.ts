import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Reading error messages', de: 'Fehlermeldungen lesen' },
	summary: {
		en: 'A traceback tells you what went wrong and where: the last line names the error, the lines above point to the code.',
		de: 'Ein Traceback sagt dir, was schiefging und wo: Die letzte Zeile nennt den Fehler, die Zeilen darüber zeigen auf den Code.'
	},
	docs: [
		'tutorial:errors',
		'tutorial:syntax-errors',
		'tutorial:exceptions',
		'exceptions',
		'NameError',
		'TypeError',
		'ZeroDivisionError',
		'SyntaxError'
	],
	related: ['start/first-script', 'values/variables-and-names']
} satisfies ModuleMetaInput;
