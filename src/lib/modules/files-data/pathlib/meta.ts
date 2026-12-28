import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Paths and folders: pathlib', de: 'Pfade und Ordner: pathlib' },
	summary: {
		en: 'Name where a file lives with a Path, join folders and names with /, take a path apart, read and write a file in one line, create folders and list their files in a fixed order, for example to add up the step counts in a folder of daily logs.',
		de: 'Benenne mit einem Path, wo eine Datei liegt, füge Ordner und Namen mit / zusammen, zerlege einen Pfad, lies und schreibe eine Datei in einer Zeile, lege Ordner an und liste ihre Dateien in fester Reihenfolge auf, etwa um die Schrittzahlen in einem Ordner mit Tagesprotokollen zu addieren.'
	},
	docs: [
		'lib:pathlib',
		'pathlib.Path',
		'pathlib.Path.exists',
		'pathlib.Path.read_text',
		'pathlib.Path.write_text',
		'pathlib.Path.glob',
		'pathlib.Path.iterdir',
		'pathlib.Path.mkdir',
		'pathlib.PurePath.name',
		'pathlib.PurePath.suffix',
		'pathlib.PurePath.stem',
		'open',
		'sorted',
		'FileNotFoundError',
		'tutorial:files'
	],
	related: ['files-data/text-files', 'files-data/csv', 'stdlib/import-and-namespaces']
} satisfies ModuleMetaInput;
