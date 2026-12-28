import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Lists inside lists', de: 'Listen in Listen' },
	summary: {
		en: 'Build grids from lists of lists, reach a cell with grid[row][col], loop over rows, and avoid the trap where all rows are one list.',
		de: 'Baue Raster aus Listen von Listen, erreiche eine Zelle mit grid[row][col], gehe die Zeilen durch und meide die Falle, in der alle Zeilen dieselbe Liste sind.'
	},
	docs: [
		'types:list',
		'types:sequence',
		'tutorial:more-on-lists',
		'reference:subscriptions',
		'glossary:mutable',
		'lib:copy'
	],
	related: ['lists/list-basics', 'lists/list-mutation', 'lists/list-comprehensions']
} satisfies ModuleMetaInput;
