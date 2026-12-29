import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Generators: values on demand', de: 'Generatoren: Werte auf Abruf' },
	summary: {
		en: 'A function with yield returns a generator: next() runs it to the next yield and pauses it there. Values are made only when asked, so a sequence can be long or endless.',
		de: 'Eine Funktion mit yield gibt einen Generator zurück: next() lässt ihn bis zum nächsten yield laufen und pausiert ihn dort. Werte entstehen erst auf Abruf, die Folge kann also lang oder endlos sein.'
	},
	docs: [
		'tutorial:generators',
		'tutorial:generator-expressions',
		'reference:yield',
		'reference:generator-expressions',
		'howto:generators',
		'glossary:generator',
		'glossary:generator-expression',
		'glossary:iterator',
		'next',
		'sum',
		'list',
		'StopIteration',
		'lib:itertools',
		'itertools.islice'
	],
	related: ['functional/map-filter', 'functional/comprehensions-deep', 'functional/closures']
} satisfies ModuleMetaInput;
