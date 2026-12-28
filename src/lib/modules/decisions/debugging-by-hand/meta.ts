import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Debugging by hand', de: 'Fehlersuche von Hand' },
	summary: {
		en: 'Follow a program line by line with a table of its variables, look inside with print, and find where it differs from your plan.',
		de: 'Verfolge ein Programm Zeile für Zeile mit einer Tabelle seiner Variablen, schau mit print hinein und finde, wo es von deinem Plan abweicht.'
	},
	docs: ['print', 'tutorial:errors', 'reference:comparisons'],
	related: ['decisions/if-else', 'decisions/booleans-comparisons']
} satisfies ModuleMetaInput;
