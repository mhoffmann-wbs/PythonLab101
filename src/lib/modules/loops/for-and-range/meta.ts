import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'for and range()', de: 'for und range()' },
	summary: {
		en: 'A for loop takes the items of something one by one: the numbers of range(), or the characters of a text. The loop variable is rebound in every round.',
		de: 'Eine for-Schleife nimmt die Elemente von etwas nacheinander: die Zahlen von range() oder die Zeichen eines Textes. Die Schleifenvariable wird in jeder Runde neu gebunden.'
	},
	docs: ['reference:for', 'range', 'tutorial:for', 'tutorial:range'],
	related: ['loops/while-loop', 'loops/loop-patterns']
} satisfies ModuleMetaInput;
