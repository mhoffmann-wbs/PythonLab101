import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Testing and debugging', de: 'Testen und Fehler suchen' },
	summary: {
		en: 'A test calls your function with known inputs and checks the result: first with plain assert, then with unittest. When something is wrong, read the traceback from the bottom, shrink the input and print values to look.',
		de: 'Ein Test ruft deine Funktion mit bekannten Eingaben auf und prüft das Ergebnis: erst mit einfachem assert, dann mit unittest. Wenn etwas nicht stimmt: Traceback von unten lesen, die Eingabe verkleinern und Werte ausgeben, um nachzusehen.'
	},
	docs: [
		'lib:unittest',
		'unittest.TestCase',
		'unittest.TestCase.assertEqual',
		'unittest.TestCase.assertRaises',
		'unittest.main',
		'str.split',
		'reference:assert',
		'reference:with',
		'AssertionError',
		'tutorial:f-strings',
		'reference:f-strings',
		'breakpoint',
		'lib:pdb'
	],
	related: [
		'errors/defensive-input',
		'start/reading-error-messages',
		'craft/raise-and-propagate',
		'objects/classes-init'
	]
} satisfies ModuleMetaInput;
