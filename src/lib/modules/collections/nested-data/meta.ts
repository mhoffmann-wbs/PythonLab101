import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Combining containers', de: 'Container kombinieren' },
	summary: {
		en: 'Build a table of records as a list of dicts, read a field with books[1]["title"], loop, filter and total a field, keep names in a dict of lists, group records by a field, and see that a record taken from the list is the same dict.',
		de: 'Baue eine Tabelle aus Datensätzen als Liste von Dicts, lies ein Feld mit books[1]["title"], gehe durch, filtere und summiere ein Feld, halte Namen in einem Dict von Listen, gruppiere Datensätze nach einem Feld und sieh, dass ein aus der Liste genommener Datensatz dasselbe Dict ist.'
	},
	docs: [
		'tutorial:dictionaries',
		'types:dict',
		'tutorial:looping',
		'tutorial:list-comprehensions',
		'reference:subscriptions',
		'glossary:mutable',
		'KeyError',
		'TypeError'
	],
	related: [
		'collections/dict-basics',
		'collections/dict-iteration',
		'lists/nested-lists',
		'lists/list-mutation',
		'lists/list-comprehensions',
		'functional/lambda-and-key'
	]
} satisfies ModuleMetaInput;
