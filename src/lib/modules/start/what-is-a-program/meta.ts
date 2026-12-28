import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'What is a program?', de: 'Was ist ein Programm?' },
	summary: {
		en: 'A program is a list of precise instructions that a computer carries out in order: input, processing, output.',
		de: 'Ein Programm ist eine Liste genauer Anweisungen, die ein Computer der Reihe nach ausführt: Eingabe, Verarbeitung, Ausgabe.'
	},
	docs: ['tutorial:appetite', 'tutorial:introduction', 'print'],
	related: ['start/interpreter-and-repl', 'start/first-script']
} satisfies ModuleMetaInput;
