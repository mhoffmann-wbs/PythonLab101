import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'lambda and key functions', de: 'lambda und Schlüsselfunktionen' },
	summary: {
		en: 'A function is an object you can hand to another function. lambda writes a tiny one inline; sorted, max and min use it as a key to decide what to compare.',
		de: 'Eine Funktion ist ein Objekt, das du an eine andere Funktion übergeben kannst. lambda schreibt eine winzige direkt an Ort und Stelle; sorted, max und min nutzen sie als Schlüssel, der bestimmt, was verglichen wird.'
	},
	docs: [
		'sorted',
		'max',
		'min',
		'len',
		'str.lower',
		'howto:sorting',
		'howto:sorting-key',
		'tutorial:lambda',
		'reference:lambda',
		'glossary:lambda',
		'glossary:key-function',
		'types:list',
		'TypeError'
	],
	related: [
		'lists/sort-and-search',
		'functions/def-and-return',
		'functional/comprehensions-deep',
		'functional/map-filter'
	]
} satisfies ModuleMetaInput;
