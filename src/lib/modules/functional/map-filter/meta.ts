import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'map, filter, any and all', de: 'map, filter, any und all' },
	summary: {
		en: 'map and filter apply a function to every item or keep the items it likes, and hand them out one at a time as an iterator. any and all ask whether some or every item is true.',
		de: 'map und filter wenden eine Funktion auf jedes Element an oder behalten die Elemente, die sie mag, und geben sie als Iterator einzeln heraus. any und all fragen, ob einige oder alle Elemente wahr sind.'
	},
	docs: [
		'map',
		'filter',
		'any',
		'all',
		'next',
		'list',
		'int',
		'str.strip',
		'str.split',
		'str.isdigit',
		'glossary:iterator',
		'types:iterator',
		'types:truth',
		'howto:functional',
		'tutorial:list-comprehensions'
	],
	related: [
		'functional/lambda-and-key',
		'functional/comprehensions-deep',
		'functional/generators',
		'lists/list-comprehensions'
	]
} satisfies ModuleMetaInput;
