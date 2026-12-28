import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'break, continue and pass', de: 'break, continue und pass' },
	summary: {
		en: 'break leaves a loop at once, continue skips to the next round, and pass does nothing where a line is required.',
		de: 'break verlässt eine Schleife sofort, continue springt zur nächsten Runde, und pass tut nichts, wo eine Zeile verlangt wird.'
	},
	docs: [
		'reference:break',
		'reference:continue',
		'reference:pass',
		'tutorial:break-continue',
		'tutorial:pass'
	],
	related: ['loops/loop-patterns', 'loops/loop-else']
} satisfies ModuleMetaInput;
