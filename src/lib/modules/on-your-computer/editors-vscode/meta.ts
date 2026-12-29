import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 30,
	title: { en: 'An editor: VS Code', de: 'Ein Editor: VS Code' },
	summary: {
		en: 'Write and run Python in Visual Studio Code with its Python extension: pick the interpreter, run a file, use the terminal and the debugger, and know the alternatives.',
		de: 'Schreibe und starte Python in Visual Studio Code mit der Python-Erweiterung: Interpreter wählen, Datei ausführen, Terminal und Debugger nutzen und die Alternativen kennen.'
	},
	docs: ['using:editors', 'lib:idle', 'lib:pdb', 'breakpoint'],
	related: [
		'on-your-computer/installing-python',
		'on-your-computer/scripts-and-repl',
		'craft/testing-and-debugging',
		'start/reading-error-messages'
	]
} satisfies ModuleMetaInput;
