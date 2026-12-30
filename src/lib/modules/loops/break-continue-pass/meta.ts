import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'break, continue and pass', de: 'break, continue und pass' },
	summary: {
		en: 'break leaves a loop at once, continue skips to the next round, and pass does nothing where a line is required. while True with break reads input until a stop word.',
		de: 'break verlässt eine Schleife sofort, continue springt zur nächsten Runde, und pass tut nichts, wo eine Zeile verlangt wird. while True mit break liest Eingaben bis zu einem Stoppwort.'
	},
	docs: [
		'reference:break',
		'reference:continue',
		'reference:pass',
		'reference:while',
		'tutorial:break-continue',
		'tutorial:pass'
	],
	related: ['loops/while-loop', 'loops/loop-patterns', 'loops/loop-else']
} satisfies ModuleMetaInput;
