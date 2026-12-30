import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Booleans and comparisons', de: 'Wahrheitswerte und Vergleiche' },
	summary: {
		en: 'A comparison asks a question and answers True or False. Those two values decide what a program does next. is asks whether two names share one object.',
		de: 'Ein Vergleich stellt eine Frage und antwortet mit True oder False. Diese beiden Werte entscheiden, was ein Programm als Nächstes tut. is fragt, ob zwei Namen ein Objekt teilen.'
	},
	docs: [
		'reference:comparisons',
		'types:comparisons',
		'bool',
		'type',
		'reference:is',
		'None',
		'round'
	],
	related: ['decisions/if-else']
} satisfies ModuleMetaInput;
