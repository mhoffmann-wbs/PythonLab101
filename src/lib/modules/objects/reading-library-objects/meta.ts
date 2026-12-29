import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Reading library objects', de: 'Objekte aus Bibliotheken lesen' },
	summary: {
		en: 'How objects print (`__str__` and `__repr__`), the library pattern "create, `fit`, `predict`, read results", and how to explore an unknown object with `type`, `dir`, `vars`, `hasattr` and `getattr`.',
		de: 'Wie Objekte ausgegeben werden (`__str__` und `__repr__`), das Bibliotheksmuster „erzeugen, `fit`, `predict`, Ergebnisse lesen“ und wie du ein unbekanntes Objekt mit `type`, `dir`, `vars`, `hasattr` und `getattr` erkundest.'
	},
	docs: [
		'lib:collections',
		'lib:datetime',
		'lib:pathlib',
		'collections.Counter',
		'datetime.date',
		'datetime.timedelta',
		'pathlib.Path',
		'print',
		'repr',
		'str',
		'type',
		'dir',
		'help',
		'vars',
		'hasattr',
		'getattr',
		'object.__repr__',
		'object.__str__',
		'reference:special-methods',
		'tutorial:classes',
		'AttributeError',
		'TypeError'
	],
	related: ['objects/classes-init', 'stdlib/collections-module', 'stdlib/datetime']
} satisfies ModuleMetaInput;
