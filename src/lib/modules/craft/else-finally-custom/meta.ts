import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'else, finally and your own exceptions', de: 'else, finally und eigene Exceptions' },
	summary: {
		en: 'The full try statement: else for code that needs the try result, finally for code that always runs, and your own exception classes such as OutOfStockError.',
		de: 'Die vollständige try-Anweisung: else für Code, der das Ergebnis des try-Blocks braucht, finally für Code, der immer läuft, und eigene Exception-Klassen wie OutOfStockError.'
	},
	docs: [
		'tutorial:handling-exceptions',
		'tutorial:cleanup',
		'tutorial:user-exceptions',
		'reference:try',
		'reference:with',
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
