import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'List comprehensions', de: 'List Comprehensions' },
	summary: {
		en: 'Build a new list from another one in a single line, with an optional filter, and know when a loop is the better choice.',
		de: 'Baue in einer Zeile eine neue Liste aus einer anderen, mit optionalem Filter, und wisse, wann eine Schleife die bessere Wahl ist.'
	},
	docs: [
		'tutorial:list-comprehensions',
		'glossary:list-comprehension',
		'types:list',
		'tutorial:more-on-lists'
	],
	related: ['lists/list-basics', 'lists/nested-lists', 'loops/loop-patterns']
} satisfies ModuleMetaInput;
