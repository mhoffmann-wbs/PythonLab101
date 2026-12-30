import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Parameters and arguments', de: 'Parameter und Argumente' },
	summary: {
		en: 'Pass arguments by position or by keyword, give parameters defaults, and watch out for a default list that is shared. A docstring documents a function; * and / in a signature say how to pass arguments.',
		de: 'Übergib Argumente nach Position oder per Schlüsselwort, gib Parametern Standardwerte und achte auf eine Standardliste, die geteilt wird. Ein Docstring dokumentiert eine Funktion; * und / in einer Signatur sagen, wie Argumente übergeben werden.'
	},
	docs: [
		'tutorial:default-args',
		'tutorial:keyword-args',
		'reference:calls',
		'glossary:parameter',
		'glossary:argument',
		'tutorial:docstrings',
		'help',
		'tutorial:special-parameters',
		'sorted'
	],
	related: ['functions/def-and-return', 'functions/args-kwargs']
} satisfies ModuleMetaInput;
