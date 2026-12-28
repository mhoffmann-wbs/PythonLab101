import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Strings as sequences', de: 'Strings als Folgen' },
	summary: {
		en: 'Take text apart: count characters, pick one by its index, cut out slices, test for a substring, loop over the characters, and see why a string is never changed in place.',
		de: 'Nimm Text auseinander: zähle Zeichen, wähle eines über seinen Index, schneide Teilstücke aus, prüfe auf einen Teilstring, durchlaufe die Zeichen und sieh, warum ein String nie an Ort und Stelle geändert wird.'
	},
	docs: [
		'types:str',
		'tutorial:strings',
		'len',
		'IndexError',
		'TypeError',
		'reference:subscriptions',
		'reference:slicings',
		'reference:membership',
		'types:sequence',
		'glossary:sequence',
		'glossary:immutable'
	],
	related: [
		'text/string-methods',
		'text/formatting',
		'values/literals-and-types',
		'lists/list-basics'
	]
} satisfies ModuleMetaInput;
