import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'Your own types with class', de: 'Eigene Typen mit class' },
	summary: {
		en: 'A class is a blueprint: calling it makes an instance, __init__ sets it up, self is that new object, and each instance keeps its own attributes.',
		de: 'Eine Klasse ist eine Bauvorlage: Ihr Aufruf erzeugt eine Instanz, __init__ richtet sie ein, self ist dieses neue Objekt, und jede Instanz hat ihre eigenen Attribute.'
	},
	docs: [
		'reference:class',
		'tutorial:classes',
		'tutorial:class-definition',
		'tutorial:instance-objects',
		'tutorial:method-objects',
		'object.__init__',
		'glossary:class',
		'glossary:method',
		'glossary:attribute',
		'TypeError',
		'AttributeError',
		'NameError'
	],
	related: [
		'objects/objects-and-methods',
		'objects/class-vs-instance-vars',
		'objects/reading-library-objects'
	]
} satisfies ModuleMetaInput;
