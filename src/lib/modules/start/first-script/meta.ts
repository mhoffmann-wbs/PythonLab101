import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Your first program', de: 'Dein erstes Programm' },
	summary: {
		en: 'print shows text and numbers, with sep= and end= for what goes between and after. Python runs the lines from top to bottom, and ignores comments.',
		de: 'print zeigt Text und Zahlen an, mit sep= und end= für das Dazwischen und Danach. Python führt die Zeilen von oben nach unten aus und ignoriert Kommentare.'
	},
	docs: [
		'print',
		'tutorial:introduction',
		'tutorial:strings',
		'reference:comments',
		'tutorial:keyword-args'
	]
} satisfies ModuleMetaInput;
