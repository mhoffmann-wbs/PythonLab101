import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 60,
	title: { en: 'Choosing a tool', de: 'Das passende Werkzeug wählen' },
	summary: {
		en: 'Which tool fits which task: the standard library first, then numpy, pandas, matplotlib, requests or scikit-learn, and how to judge a package you have never heard of.',
		de: 'Welches Werkzeug zu welcher Aufgabe passt: zuerst die Standardbibliothek, dann numpy, pandas, matplotlib, requests oder scikit-learn, und wie du ein Paket beurteilst, das du nicht kennst.'
	},
	docs: ['lib:statistics', 'statistics.mean', 'tutorial:stdlib', 'glossary:package', 'installing'],
	related: ['ecosystem/numpy', 'craft/packages-and-pip', 'objects/reading-library-objects']
} satisfies ModuleMetaInput;
