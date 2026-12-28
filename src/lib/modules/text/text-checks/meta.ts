import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Checking and comparing text', de: 'Text prüfen und vergleichen' },
	summary: {
		en: 'Ask a text what it contains with isdigit() and friends before you convert it, compare texts with == and <, and see that every character is a number you can get with ord() and chr().',
		de: 'Frage einen Text mit isdigit() und Co., was er enthält, bevor du ihn umwandelst, vergleiche Texte mit == und <, und sieh, dass jedes Zeichen eine Zahl ist, die du mit ord() und chr() bekommst.'
	},
	docs: [
		'str.isdigit',
		'str.isalpha',
		'str.lower',
		'types:str-methods',
		'ord',
		'chr',
		'repr',
		'howto:unicode',
		'ValueError'
	],
	related: ['text/string-methods', 'text/formatting', 'lists/list-basics']
} satisfies ModuleMetaInput;
