import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'Calculating with math', de: 'Rechnen mit math' },
	summary: {
		en: 'Square roots, pi, rounding down and up, and a safe way to compare decimal numbers: the math module, shown with the distance between two points on a map.',
		de: 'Wurzeln, Pi, Abrunden und Aufrunden und ein sicherer Vergleich von Dezimalzahlen: das Modul math, gezeigt an der Entfernung zwischen zwei Punkten auf einer Karte.'
	},
	docs: [
		'lib:math',
		'math.sqrt',
		'math.isclose',
		'round',
		'int',
		'float',
		'abs',
		'ValueError',
		'tutorial:stdlib'
	],
	related: [
		'stdlib/import-and-namespaces',
		'stdlib/random',
		'values/numbers-bits-notation',
		'functions/def-and-return'
	]
} satisfies ModuleMetaInput;
