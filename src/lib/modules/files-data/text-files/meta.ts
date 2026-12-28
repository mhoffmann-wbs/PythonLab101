import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Reading and writing text files', de: 'Textdateien lesen und schreiben' },
	summary: {
		en: 'Open a text file with open() and with, read it whole or line by line, write and append to it, and handle a file that does not exist, for example a shopping list that outlives the program.',
		de: 'Öffne eine Textdatei mit open() und with, lies sie ganz oder Zeile für Zeile, schreibe und hänge an, und behandle eine Datei, die es nicht gibt, etwa eine Einkaufsliste, die das Programm überdauert.'
	},
	docs: [
		'open',
		'tutorial:files',
		'tutorial:file-methods',
		'reference:with',
		'glossary:file-object',
		'str.strip',
		'FileNotFoundError'
	],
	related: ['stdlib/import-and-namespaces', 'files-data/csv', 'errors/try-except']
} satisfies ModuleMetaInput;
