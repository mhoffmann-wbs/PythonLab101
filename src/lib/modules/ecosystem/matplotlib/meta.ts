import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'matplotlib: drawing charts', de: 'matplotlib: Diagramme zeichnen' },
	summary: {
		en: 'matplotlib turns lists of numbers into pictures: a line plot with title and axis labels, and a bar chart.',
		de: 'matplotlib macht aus Listen von Zahlen Bilder: ein Liniendiagramm mit Titel und Achsenbeschriftung und ein Balkendiagramm.'
	},
	docs: ['list', 'tutorial:lists', 'installing', 'tutorial:venv'],
	related: ['ecosystem/pandas', 'ecosystem/numpy', 'lists/list-basics']
} satisfies ModuleMetaInput;
