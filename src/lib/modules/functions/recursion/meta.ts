import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 60,
	title: { en: 'Recursion', de: 'Rekursion' },
	summary: {
		en: 'A function that calls itself. The call stack grows with every call and shrinks with every return; a base case stops it.',
		de: 'Eine Funktion, die sich selbst aufruft. Der Aufrufstapel wächst mit jedem Aufruf und schrumpft mit jedem Return; ein Basisfall stoppt sie.'
	},
	docs: ['tutorial:functions', 'RecursionError', 'reference:return'],
	related: ['functions/def-and-return', 'functions/scope']
} satisfies ModuleMetaInput;
