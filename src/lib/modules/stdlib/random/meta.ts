import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Random numbers', de: 'Zufallszahlen' },
	summary: {
		en: 'Roll dice, pick a raffle winner and shuffle a list with the random module, and see why a seed makes "random" numbers repeat exactly.',
		de: 'Würfle, ziehe einen Gewinner und mische eine Liste mit dem Modul random, und sieh, warum ein Seed die "zufälligen" Zahlen exakt wiederholbar macht.'
	},
	docs: [
		'lib:random',
		'random.seed',
		'random.randint',
		'random.choice',
		'lib:index',
		'IndexError',
		'ValueError',
		'None'
	],
	related: [
		'stdlib/import-and-namespaces',
		'stdlib/math',
		'lists/list-mutation',
		'lists/sort-and-search'
	]
} satisfies ModuleMetaInput;
