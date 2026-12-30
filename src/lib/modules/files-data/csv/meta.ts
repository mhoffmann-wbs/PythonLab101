import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'Tables in CSV files', de: 'Tabellen in CSV-Dateien' },
	summary: {
		en: 'Read a table stored as text with csv.reader and csv.DictReader, turn its values from text into numbers, and write rows back with csv.writer and csv.DictWriter, for example to add up the kilos in a fruit stand log.',
		de: 'Lies eine als Text gespeicherte Tabelle mit csv.reader und csv.DictReader, wandle ihre Werte von Text in Zahlen um und schreibe Zeilen mit csv.writer und csv.DictWriter zurück, etwa um die Kilos aus dem Protokoll eines Obststands zu addieren.'
	},
	docs: [
		'lib:csv',
		'csv.reader',
		'csv.writer',
		'csv.DictReader',
		'csv.DictWriter',
		'open',
		'reference:with',
		'str.split',
		'next',
		'int',
		'ValueError',
		'TypeError'
	],
	related: ['files-data/text-files', 'files-data/json', 'collections/nested-data']
} satisfies ModuleMetaInput;
