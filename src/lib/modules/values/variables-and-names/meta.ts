import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'Variables and names', de: 'Variablen und Namen' },
	summary: {
		en: 'An assignment lets a name point to a value in memory. Assign again, and the name moves to a new value. One line can assign several names, and swap two.',
		de: 'Eine Zuweisung lässt einen Namen auf einen Wert im Speicher zeigen. Weist du neu zu, wandert der Name zu einem neuen Wert. Eine Zeile kann mehreren Namen zuweisen und zwei vertauschen.'
	},
	docs: ['reference:assignment', 'reference:objects', 'reference:identifiers', 'reference:naming'],
	related: ['values/input-and-conversion']
} satisfies ModuleMetaInput;
