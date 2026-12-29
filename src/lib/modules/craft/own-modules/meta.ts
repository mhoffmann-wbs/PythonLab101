import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Your own modules', de: 'Eigene Module' },
	summary: {
		en: 'Split a program into files: every .py file is a module you can import, import runs it once, __name__ tells whether a file is run or imported, and a file named like a standard library module gets in its way.',
		de: 'Teile ein Programm in Dateien: Jede .py-Datei ist ein Modul, das du importieren kannst, import führt sie einmal aus, __name__ verrät, ob eine Datei gestartet oder importiert wird, und eine Datei mit dem Namen eines Standardbibliotheks-Moduls kommt ihm in die Quere.'
	},
	docs: [
		'tutorial:modules',
		'tutorial:modules-as-scripts',
		'reference:import',
		'lib:__main__',
		'lib:statistics',
		'ModuleNotFoundError',
		'AttributeError',
		'NameError'
	],
	related: [
		'stdlib/import-and-namespaces',
		'functions/scope',
		'files-data/text-files',
		'errors/try-except'
	]
} satisfies ModuleMetaInput;
