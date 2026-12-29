import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Functions that remember: closures', de: 'Funktionen mit Gedächtnis: Closures' },
	summary: {
		en: 'A function defined inside another can keep the outer names it uses in cells, even after the outer call has ended. nonlocal lets it assign to them.',
		de: 'Eine Funktion, die in einer anderen definiert wird, kann die äußeren Namen, die sie nutzt, in Zellen behalten, auch nachdem der äußere Aufruf zu Ende ist. nonlocal erlaubt ihr, sie zuzuweisen.'
	},
	docs: [
		'reference:nonlocal',
		'reference:global',
		'reference:def',
		'reference:name-resolution',
		'tutorial:scopes',
		'tutorial:lambda',
		'glossary:nested-scope',
		'glossary:closure-variable',
		'UnboundLocalError'
	],
	related: ['functions/scope', 'functional/lambda-and-key', 'functional/generators']
} satisfies ModuleMetaInput;
