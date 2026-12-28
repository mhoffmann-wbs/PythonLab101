import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Sort and search', de: 'Sortieren und Suchen' },
	summary: {
		en: 'Put a list in order with sorted() and sort(), find its smallest and largest values, and search it with in, index() and a loop.',
		de: 'Bring eine Liste mit sorted() und sort() in Reihenfolge, finde ihren kleinsten und größten Wert und durchsuche sie mit in, index() und einer Schleife.'
	},
	docs: [
		'sorted',
		'reversed',
		'min',
		'max',
		'sum',
		'len',
		'ValueError',
		'howto:sorting',
		'types:list',
		'tutorial:more-on-lists',
		'reference:membership'
	],
	related: ['lists/list-basics', 'lists/list-mutation', 'loops/loop-patterns']
} satisfies ModuleMetaInput;
