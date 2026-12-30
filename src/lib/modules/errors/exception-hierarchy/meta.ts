import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'The exception family tree', de: 'Der Stammbaum der Fehler' },
	summary: {
		en: 'Error types form a family tree: one except clause for LookupError catches both IndexError and KeyError. The first matching clause wins, and a catch that is too wide hides real bugs.',
		de: 'Fehlertypen bilden einen Stammbaum: Ein except für LookupError fängt IndexError und KeyError. Die erste passende Klausel gewinnt, und ein zu weites Fangen versteckt echte Fehler.'
	},
	docs: [
		'exceptions:hierarchy',
		'LookupError',
		'ArithmeticError',
		'Exception',
		'BaseException',
		'KeyError',
		'IndexError',
		'ZeroDivisionError',
		'NameError',
		'isinstance',
		'tutorial:handling-exceptions',
		'KeyboardInterrupt'
	],
	related: [
		'errors/exceptions-intro',
		'errors/try-except',
		'errors/defensive-input',
		'start/reading-error-messages'
	]
} satisfies ModuleMetaInput;
