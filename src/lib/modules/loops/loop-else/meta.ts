import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'else on a loop', de: 'else bei einer Schleife' },
	summary: {
		en: 'The else of a loop runs when the loop finished without break: the clean way to say "not found".',
		de: 'Das else einer Schleife läuft, wenn die Schleife ohne break zu Ende ging: der saubere Weg, „nicht gefunden“ zu sagen.'
	},
	docs: ['tutorial:loop-else', 'reference:for', 'reference:while', 'reference:break'],
	related: ['loops/break-continue-pass']
} satisfies ModuleMetaInput;
