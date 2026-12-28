import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Dates and times: datetime', de: 'Datum und Uhrzeit: datetime' },
	summary: {
		en: 'Make dates, read their year, month and day, add and subtract days with timedelta, compare dates and turn them into text, for example to compute when a library book is due.',
		de: 'Erzeuge Datumswerte, lies Jahr, Monat und Tag, addiere und subtrahiere Tage mit timedelta, vergleiche Daten und wandle sie in Text um, etwa um auszurechnen, wann ein Bibliotheksbuch fällig ist.'
	},
	docs: [
		'lib:datetime',
		'datetime.date',
		'datetime.timedelta',
		'datetime.strftime',
		'ValueError',
		'tutorial:stdlib'
	],
	related: ['stdlib/import-and-namespaces', 'stdlib/math', 'stdlib/random']
} satisfies ModuleMetaInput;
