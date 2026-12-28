import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'Sets: each value once', de: 'Mengen: jeder Wert einmal' },
	summary: {
		en: 'A set holds each value once, with no order and no index. Remove duplicates with set(), add and discard values, test with in, and combine sets with |, & and -.',
		de: 'Eine Menge hält jeden Wert nur einmal, ohne Reihenfolge und ohne Index. Entferne Duplikate mit set(), füge Werte hinzu und entferne sie, prüfe mit in und kombiniere Mengen mit |, & und -.'
	},
	docs: [
		'set',
		'types:set',
		'tutorial:sets',
		'glossary:hashable',
		'glossary:immutable',
		'reference:membership',
		'sorted',
		'KeyError',
		'TypeError'
	],
	related: ['collections/tuples', 'collections/dict-basics', 'lists/list-basics']
} satisfies ModuleMetaInput;
