import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Loop patterns', de: 'Schleifenmuster' },
	summary: {
		en: 'Four patterns come back again and again: an accumulator, a counter, finding a maximum, and a loop inside a loop.',
		de: 'Vier Muster kehren immer wieder: ein Akkumulator, ein Zähler, das Suchen eines Maximums und eine Schleife in einer Schleife.'
	},
	docs: ['reference:for', 'print', 'range', 'int'],
	related: ['loops/for-and-range', 'loops/break-continue-pass']
} satisfies ModuleMetaInput;
