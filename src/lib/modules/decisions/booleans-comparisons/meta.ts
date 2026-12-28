import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Booleans and comparisons', de: 'Wahrheitswerte und Vergleiche' },
	summary: {
		en: 'A comparison asks a question and answers True or False. Those two values decide what a program does next.',
		de: 'Ein Vergleich stellt eine Frage und antwortet mit True oder False. Diese beiden Werte entscheiden, was ein Programm als Nächstes tut.'
	},
	docs: ['reference:comparisons', 'types:comparisons', 'bool', 'type'],
	related: ['decisions/if-else']
} satisfies ModuleMetaInput;
