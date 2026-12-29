import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Jupyter notebooks', de: 'Jupyter-Notebooks' },
	summary: {
		en: 'A notebook is a document of code cells with the output under each one. Install JupyterLab, meet the kernel and learn the classic trap: cells share variables and run in the order you run them.',
		de: 'Ein Notebook ist ein Dokument aus Code-Zellen mit der Ausgabe unter jeder Zelle. Installiere JupyterLab, lerne den Kernel kennen und die klassische Falle: Zellen teilen Variablen und laufen in der Reihenfolge, in der du sie startest.'
	},
	docs: ['tutorial:interactive', 'glossary:repl', 'installing', 'tutorial:whatnow'],
	related: ['craft/packages-and-pip', 'on-your-computer/venv-and-pip', 'start/interpreter-and-repl']
} satisfies ModuleMetaInput;
