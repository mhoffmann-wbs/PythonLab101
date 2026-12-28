import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'What is an exception?', de: 'Was ist eine Exception?' },
	summary: {
		en: 'When Python cannot carry out an operation it raises an exception that travels up the call stack, ending every function on its way, until something handles it or the program stops.',
		de: 'Wenn Python eine Operation nicht ausführen kann, löst es eine Exception aus. Sie wandert den Aufrufstapel hinauf und beendet dabei jede Funktion, bis etwas sie behandelt oder das Programm stoppt.'
	},
	docs: [
		'exceptions',
		'tutorial:errors',
		'tutorial:exceptions',
		'ZeroDivisionError',
		'ValueError',
		'TypeError',
		'IndexError',
		'KeyError',
		'NameError'
	],
	related: [
		'errors/try-except',
		'errors/exception-hierarchy',
		'start/reading-error-messages',
		'functions/recursion'
	]
} satisfies ModuleMetaInput;
