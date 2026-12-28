import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Literals and types', de: 'Literale und Typen' },
	summary: {
		en: 'A literal is a value written straight into the code. Every value has a type: int, float, str, bool or None.',
		de: 'Ein Literal ist ein Wert, den du direkt in den Code schreibst. Jeder Wert hat einen Typ: int, float, str, bool oder None.'
	},
	docs: [
		'type',
		'int',
		'float',
		'str',
		'bool',
		'None',
		'reference:literals',
		'reference:string-literals',
		'tutorial:numbers',
		'tutorial:strings'
	],
	related: ['values/variables-and-names', 'values/input-and-conversion']
} satisfies ModuleMetaInput;
