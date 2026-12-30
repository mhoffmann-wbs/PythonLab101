import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Lists: items, indexes and slices', de: 'Listen: Elemente, Indizes und Slices' },
	summary: {
		en: 'A list holds values in order. Count its items with len(), pick one by index (from 0, or from the end with a minus), cut out a slice, test with in, and loop over it, numbered with enumerate(). split() turns text into a list, join() turns it back.',
		de: 'Eine Liste hält Werte in einer Reihenfolge. Zähle die Elemente mit len(), wähle eines per Index (ab 0 oder mit Minus vom Ende), schneide einen Slice heraus, prüfe mit in und gehe in einer Schleife durch, nummeriert mit enumerate(). split() macht aus Text eine Liste, join() wieder Text.'
	},
	docs: [
		'list',
		'len',
		'enumerate',
		'str.split',
		'str.join',
		'IndexError',
		'tutorial:lists',
		'types:list',
		'types:sequence',
		'reference:subscriptions',
		'reference:slicings',
		'reference:membership',
		'tutorial:for',
		'glossary:sequence'
	],
	related: ['lists/list-mutation', 'loops/for-and-range']
} satisfies ModuleMetaInput;
