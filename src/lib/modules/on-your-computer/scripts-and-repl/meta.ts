import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 20,
	title: { en: 'Scripts and the REPL', de: 'Skripte und die REPL' },
	summary: {
		en: 'Save a script as a .py file, run it from a terminal with python, use the interactive REPL, pass command line arguments with sys.argv, and start modules with python -m.',
		de: 'Speichere ein Skript als .py-Datei, starte es im Terminal mit python, nutze die interaktive REPL, übergib Kommandozeilenargumente mit sys.argv und starte Module mit python -m.'
	},
	docs: [
		'tutorial:interpreter',
		'tutorial:interactive',
		'using:cmdline',
		'using:option-m',
		'lib:sys',
		'sys.argv',
		'tutorial:modules-as-scripts'
	],
	related: [
		'start/interpreter-and-repl',
		'start/first-script',
		'craft/own-modules',
		'on-your-computer/installing-python'
	]
} satisfies ModuleMetaInput;
