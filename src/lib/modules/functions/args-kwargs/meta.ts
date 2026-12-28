import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: '*args and **kwargs', de: '*args und **kwargs' },
	summary: {
		en: '*args collects extra positional arguments in a tuple, **kwargs extra keyword arguments in a dict. In a call, * and ** unpack.',
		de: '*args sammelt zusätzliche Positionsargumente in einem Tupel, **kwargs zusätzliche Schlüsselwortargumente in einem Dict. In einem Aufruf entpacken * und **.'
	},
	docs: ['tutorial:arbitrary-args', 'tutorial:unpacking-args', 'reference:calls'],
	related: ['functions/parameters-and-arguments']
} satisfies ModuleMetaInput;
