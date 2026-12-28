import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: {
		en: 'Algorithms: a recipe for a problem',
		de: 'Algorithmen: ein Rezept für ein Problem'
	},
	summary: {
		en: 'An algorithm is a finite list of unambiguous steps. Break the problem into steps, write them in plain words, then in Python.',
		de: 'Ein Algorithmus ist eine endliche Liste eindeutiger Schritte. Zerlege das Problem in Schritte, schreib sie in Worten und dann in Python.'
	},
	docs: ['tutorial:numbers', 'reference:comments', 'print'],
	related: ['start/first-script', 'values/variables-and-names']
} satisfies ModuleMetaInput;
