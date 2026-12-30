import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Tuples', de: 'Tupel' },
	summary: {
		en: 'Keep a fixed record such as a date or a point in a tuple, unpack it into names, swap two names in one line, take the first item and the rest with first, *rest, and see that a tuple cannot be changed, only replaced.',
		de: 'Halte einen festen Datensatz wie ein Datum oder einen Punkt in einem Tupel, packe ihn in Namen aus, vertausche zwei Namen in einer Zeile, nimm mit first, *rest das erste Element und den Rest und sieh, dass sich ein Tupel nicht ändern, nur ersetzen lässt.'
	},
	docs: [
		'tuple',
		'types:tuple',
		'tutorial:tuples',
		'glossary:immutable',
		'TypeError',
		'ValueError',
		'reference:assignment'
	],
	related: [
		'lists/list-basics',
		'lists/list-mutation',
		'collections/sets',
		'collections/dict-basics'
	]
} satisfies ModuleMetaInput;
