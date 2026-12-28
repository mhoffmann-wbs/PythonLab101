import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Numbers: bits and notation', de: 'Zahlen: Bits und Schreibweisen' },
	summary: {
		en: 'Write whole numbers in binary, octal or hex, and floats in scientific notation. Bitwise operators work on the binary digits.',
		de: 'Schreibe ganze Zahlen binär, oktal oder hexadezimal und Floats in wissenschaftlicher Notation. Bitoperatoren arbeiten mit den Binärziffern.'
	},
	docs: [
		'bin',
		'oct',
		'hex',
		'int',
		'float',
		'reference:integer-literals',
		'reference:float-literals',
		'reference:bitwise',
		'reference:shifting',
		'types:bitwise',
		'types:numeric'
	],
	related: ['values/operators-and-expressions', 'values/literals-and-types']
} satisfies ModuleMetaInput;
