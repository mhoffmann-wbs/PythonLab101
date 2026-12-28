import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'String methods', de: 'String-Methoden' },
	summary: {
		en: 'Ask a piece of text to do something with a dot: change its case, trim spaces, replace parts, search it, count in it. Every method hands back a new string and leaves the old one alone.',
		de: 'Bitte einen Text mit einem Punkt, etwas zu tun: Groß- und Kleinschreibung ändern, Leerzeichen abschneiden, Teile ersetzen, darin suchen und zählen. Jede Methode liefert einen neuen String zurück und lässt den alten unverändert.'
	},
	docs: [
		'types:str-methods',
		'str.upper',
		'str.lower',
		'str.strip',
		'str.replace',
		'str.find',
		'str.count',
		'str.startswith',
		'ValueError',
		'input',
		'glossary:immutable'
	],
	related: ['text/string-basics', 'text/formatting', 'text/text-checks', 'lists/list-basics']
} satisfies ModuleMetaInput;
