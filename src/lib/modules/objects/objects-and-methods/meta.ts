import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Objects and methods', de: 'Objekte und Methoden' },
	summary: {
		en: 'Everything in Python is an object with a type and attributes. A method is a function attribute you call with a dot: str methods return new strings, list methods change the list in place.',
		de: 'Alles in Python ist ein Objekt mit einem Typ und Attributen. Eine Methode ist ein Funktions-Attribut, das du mit einem Punkt aufrufst: str-Methoden liefern neue Strings, list-Methoden ändern die Liste direkt.'
	},
	docs: [
		'glossary:object',
		'glossary:attribute',
		'glossary:method',
		'tutorial:method-objects',
		'reference:attribute-references',
		'type',
		'isinstance',
		'dir',
		'str.upper',
		'tutorial:more-on-lists',
		'glossary:immutable',
		'None',
		'AttributeError',
		'lib:datetime',
		'datetime.date'
	],
	related: ['lists/list-mutation', 'text/string-methods', 'objects/classes-init']
} satisfies ModuleMetaInput;
