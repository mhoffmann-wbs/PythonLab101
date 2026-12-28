import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'elif chains', de: 'elif-Ketten' },
	summary: {
		en: 'With elif you test several conditions in a row. Only the first one that is True runs, so the order matters.',
		de: 'Mit elif prüfst du mehrere Bedingungen nacheinander. Nur die erste, die True ist, läuft, also kommt es auf die Reihenfolge an.'
	},
	docs: ['tutorial:if', 'reference:if'],
	related: ['decisions/if-else', 'decisions/nested-and-compound']
} satisfies ModuleMetaInput;
