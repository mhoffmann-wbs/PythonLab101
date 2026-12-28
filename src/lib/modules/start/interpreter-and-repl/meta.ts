import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'The interpreter and the REPL', de: 'Der Interpreter und die REPL' },
	summary: {
		en: 'The interpreter reads and runs Python. A script runs top to bottom; the REPL answers one line at a time and echoes values.',
		de: 'Der Interpreter liest Python und führt es aus. Ein Skript läuft von oben nach unten; die REPL antwortet Zeile für Zeile und gibt Werte aus.'
	},
	docs: [
		'tutorial:interpreter',
		'tutorial:interactive',
		'glossary:interpreted',
		'glossary:repl',
		'print'
	],
	related: ['start/what-is-a-program', 'start/first-script']
} satisfies ModuleMetaInput;
