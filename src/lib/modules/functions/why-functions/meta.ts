import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'Why functions?', de: 'Wozu Funktionen?' },
	summary: {
		en: 'A function is a named block of code. def defines it and runs nothing; a call runs it, as often as you like.',
		de: 'Eine Funktion ist ein benannter Codeblock. def definiert sie und führt nichts aus; ein Aufruf führt sie aus, so oft du willst.'
	},
	docs: ['tutorial:functions', 'reference:def', 'reference:calls', 'print'],
	related: ['functions/def-and-return', 'start/first-script']
} satisfies ModuleMetaInput;
