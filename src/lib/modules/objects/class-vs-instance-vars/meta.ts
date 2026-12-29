import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'Class and instance variables', de: 'Klassen- und Instanzvariablen' },
	summary: {
		en: 'A class variable lives once on the class and every object sees it; an instance variable lives on one object. Assigning through an object shadows the class variable, and a list in the class body is shared by all.',
		de: 'Eine Klassenvariable lebt einmal an der Klasse, und jedes Objekt sieht sie; eine Instanzvariable lebt an einem Objekt. Eine Zuweisung über ein Objekt verdeckt die Klassenvariable, und eine Liste im Klassenkörper teilen alle.'
	},
	docs: [
		'tutorial:class-instance-variables',
		'tutorial:class-objects',
		'tutorial:instance-objects',
		'vars',
		'object.__dict__',
		'reference:attribute-references',
		'glossary:attribute'
	],
	related: [
		'objects/classes-init',
		'lists/list-mutation',
		'functions/parameters-and-arguments',
		'objects/objects-and-methods'
	]
} satisfies ModuleMetaInput;
