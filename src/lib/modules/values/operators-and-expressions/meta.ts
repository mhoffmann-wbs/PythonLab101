import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Operators and expressions', de: 'Operatoren und Ausdrücke' },
	summary: {
		en: 'Operators combine values into expressions. Python follows precedence rules, and += is a shortcut that rebinds a name. round, abs, min, max and divmod do everyday calculations.',
		de: 'Operatoren verbinden Werte zu Ausdrücken. Python folgt Vorrangregeln, und += ist eine Abkürzung, die einen Namen neu bindet. round, abs, min, max und divmod erledigen alltägliche Rechnungen.'
	},
	docs: [
		'types:numeric',
		'reference:arithmetic',
		'reference:power',
		'reference:unary',
		'reference:precedence',
		'reference:augmented-assignment',
		'round',
		'abs',
		'min',
		'max',
		'divmod',
		'tutorial:numbers'
	],
	related: [
		'values/variables-and-names',
		'values/literals-and-types',
		'values/numbers-bits-notation'
	]
} satisfies ModuleMetaInput;
