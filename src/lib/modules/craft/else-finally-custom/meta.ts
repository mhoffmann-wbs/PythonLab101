import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'else, finally and your own exceptions', de: 'else, finally und eigene Exceptions' },
	summary: {
		en: 'The full try statement: else for code that needs the try result, finally for code that always runs, your own exception classes such as OutOfStockError, and raise … from to turn one error into another.',
		de: 'Die vollständige try-Anweisung: else für Code, der das Ergebnis des try-Blocks braucht, finally für Code, der immer läuft, eigene Exception-Klassen wie OutOfStockError und raise … from, um aus einem Fehler einen anderen zu machen.'
	},
	docs: [
		'tutorial:handling-exceptions',
		'tutorial:cleanup',
		'tutorial:user-exceptions',
		'reference:try',
		'reference:with',
		'reference:raise',
		'tutorial:exception-chaining',
		'Exception',
		'ValueError',
		'ZeroDivisionError',
		'tutorial:inheritance'
	],
	related: [
		'craft/raise-and-propagate',
		'errors/try-except',
		'errors/exception-hierarchy',
		'objects/inheritance-isinstance',
		'files-data/text-files'
	]
} satisfies ModuleMetaInput;
