import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: {
		en: 'Nested and compound conditions',
		de: 'Verschachtelte und zusammengesetzte Bedingungen'
	},
	summary: {
		en: 'and, or and not combine conditions. An if inside an if tests step by step. not binds first, then and, then or.',
		de: 'and, or und not verbinden Bedingungen. Ein if in einem if prüft Schritt für Schritt. not bindet zuerst, dann and, dann or.'
	},
	docs: ['reference:boolean', 'types:boolean-ops', 'types:truth', 'bool'],
	related: ['decisions/elif-chains', 'decisions/debugging-by-hand']
} satisfies ModuleMetaInput;
