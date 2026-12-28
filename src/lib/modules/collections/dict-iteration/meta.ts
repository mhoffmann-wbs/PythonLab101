import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Looping over a dictionary', de: 'Über ein Dictionary schleifen' },
	summary: {
		en: 'Loop over the keys, values or items of a dictionary, count things with counts.get(x, 0) + 1, build a dictionary in a loop, and avoid changing it while looping.',
		de: 'Schleife über Schlüssel, Werte oder Paare eines Dictionarys, zähle Dinge mit counts.get(x, 0) + 1, baue ein Dictionary in einer Schleife auf und ändere es nicht während der Schleife.'
	},
	docs: [
		'tutorial:looping',
		'types:dict-views',
		'types:dict',
		'tutorial:dictionaries',
		'sorted',
		'glossary:dictionary'
	],
	related: [
		'collections/dict-basics',
		'collections/tuples',
		'collections/nested-data',
		'lists/sort-and-search'
	]
} satisfies ModuleMetaInput;
