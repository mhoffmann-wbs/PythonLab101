import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Your first program', de: 'Dein erstes Programm' },
	summary: {
		en: 'print shows text and numbers. Python runs the lines from top to bottom, and ignores comments.',
		de: 'print zeigt Text und Zahlen an. Python führt die Zeilen von oben nach unten aus und ignoriert Kommentare.'
	},
	docs: ['print', 'tutorial:introduction', 'tutorial:strings', 'reference:comments']
} satisfies ModuleMetaInput;
