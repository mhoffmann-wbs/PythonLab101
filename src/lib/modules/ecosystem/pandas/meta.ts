import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'pandas: tables of data', de: 'pandas: Tabellen mit Daten' },
	summary: {
		en: 'pandas holds data as a table: build one from a dictionary, pick a column, take its mean, filter rows with a condition, add up per group and read a CSV file.',
		de: 'pandas hält Daten als Tabelle: eine aus einem Dictionary bauen, eine Spalte wählen, ihren Mittelwert nehmen, Zeilen mit einer Bedingung filtern, pro Gruppe addieren und eine CSV-Datei einlesen.'
	},
	docs: ['tutorial:dictionaries', 'lib:csv', 'lib:statistics', 'installing'],
	related: ['ecosystem/numpy', 'files-data/csv', 'collections/nested-data']
} satisfies ModuleMetaInput;
