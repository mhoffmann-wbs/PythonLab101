import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Inheritance and isinstance', de: 'Vererbung und isinstance' },
	summary: {
		en: 'class Square(Shape) makes a subclass that gets every method of its base class, can override them, and calls super().__init__() to set up the parent part. isinstance() is True for a subclass object.',
		de: 'class Square(Shape) macht eine Unterklasse, die jede Methode ihrer Basisklasse erhält, sie überschreiben kann und mit super().__init__() den Teil der Eltern einrichtet. isinstance() ist für ein Objekt der Unterklasse True.'
	},
	docs: [
		'tutorial:inheritance',
		'super',
		'isinstance',
		'issubclass',
		'object',
		'reference:class',
		'exceptions:hierarchy',
		'AttributeError',
		'lib:json',
		'json.JSONDecodeError'
	],
	related: [
		'errors/exception-hierarchy',
		'errors/try-except',
		'objects/classes-init',
		'objects/objects-and-methods'
	]
} satisfies ModuleMetaInput;
