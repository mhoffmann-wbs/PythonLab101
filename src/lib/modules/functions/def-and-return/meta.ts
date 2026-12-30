import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'def and return', de: 'def und return' },
	summary: {
		en: 'Every call gets its own frame for its names. return hands a value back and the frame goes away. return a, b hands back one tuple.',
		de: 'Jeder Aufruf bekommt einen eigenen Frame für seine Namen. return gibt einen Wert zurück, und der Frame verschwindet. return a, b gibt ein Tupel zurück.'
	},
	docs: [
		'tutorial:functions',
		'reference:def',
		'reference:return',
		'reference:calls',
		'None',
		'divmod',
		'tutorial:tuples'
	],
	related: [
		'functions/why-functions',
		'functions/parameters-and-arguments',
		'functions/scope',
		'collections/tuples'
	]
} satisfies ModuleMetaInput;
