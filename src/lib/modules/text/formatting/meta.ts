import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Building output text', de: 'Ausgabetext bauen' },
	summary: {
		en: 'Put values into sentences and tables: str() for joining with +, sep and end for print, and f-strings with format specs for decimals, width, alignment, thousands and percent.',
		de: 'Setze Werte in Sätze und Tabellen ein: str() zum Verbinden mit +, sep und end bei print und f-Strings mit Formatangaben für Nachkommastellen, Breite, Ausrichtung, Tausender und Prozent.'
	},
	docs: [
		'print',
		'str',
		'TypeError',
		'ValueError',
		'tutorial:f-strings',
		'reference:f-strings',
		'lib:format-spec',
		'glossary:f-string',
		'tutorial:output',
		'format'
	],
	related: ['text/string-basics', 'text/string-methods', 'text/text-checks']
} satisfies ModuleMetaInput;
