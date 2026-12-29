import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'More comprehensions', de: 'Mehr Comprehensions' },
	summary: {
		en: 'Build dicts and sets the same way as lists, choose between a value rule and a filter, loop over two levels, and see what stays inside.',
		de: 'Baue Dicts und Sets wie Listen, wähle zwischen Wertregel und Filter, laufe über zwei Ebenen und sieh, was innen bleibt.'
	},
	docs: [
		'tutorial:list-comprehensions',
		'tutorial:nested-list-comprehensions',
		'tutorial:dictionaries',
		'tutorial:sets',
		'reference:comprehensions',
		'reference:conditional',
		'glossary:dictionary-comprehension',
		'glossary:set-comprehension',
		'glossary:generator-expression',
		'dict',
		'set',
		'sum',
		'NameError'
	],
	related: [
		'lists/list-comprehensions',
		'collections/dict-iteration',
		'collections/sets',
		'functional/generators'
	]
} satisfies ModuleMetaInput;
