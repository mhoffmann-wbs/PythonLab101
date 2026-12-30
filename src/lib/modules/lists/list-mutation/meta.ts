import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'Changing a list', de: 'Eine Liste verändern' },
	summary: {
		en: 'Change a list in place with item assignment, append, insert, extend, remove, pop and del, and see that two names can share one list while a copy is a new one; += changes a list in place, + makes a new one.',
		de: 'Verändere eine Liste an Ort und Stelle mit Zuweisung, append, insert, extend, remove, pop und del und sieh, dass zwei Namen eine Liste teilen können, eine Kopie aber eine neue ist; += ändert eine Liste an Ort und Stelle, + macht eine neue.'
	},
	docs: [
		'types:mutable-sequence',
		'tutorial:more-on-lists',
		'tutorial:del',
		'reference:augmented-assignment',
		'reference:del',
		'glossary:mutable',
		'reference:objects'
	],
	related: [
		'lists/list-basics',
		'lists/nested-lists',
		'functions/parameters-and-arguments',
		'values/variables-and-names'
	]
} satisfies ModuleMetaInput;
