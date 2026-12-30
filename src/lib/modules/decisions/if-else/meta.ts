import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'if and else', de: 'if und else' },
	summary: {
		en: 'An if statement runs its indented block only when the condition is True. else is the block for the other case.',
		de: 'Eine if-Anweisung führt ihren eingerückten Block nur aus, wenn die Bedingung True ist. else ist der Block für den anderen Fall.'
	},
	docs: [
		'tutorial:if',
		'reference:if',
		'reference:indentation',
		'tutorial:syntax-errors',
		'reference:conditional'
	],
	related: ['decisions/booleans-comparisons', 'decisions/elif-chains']
} satisfies ModuleMetaInput;
