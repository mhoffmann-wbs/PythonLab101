import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 10,
	title: { en: 'The while loop', de: 'Die while-Schleife' },
	summary: {
		en: 'A while loop repeats its lines as long as a condition is True. Something in the loop has to change, or it never ends.',
		de: 'Eine while-Schleife wiederholt ihre Zeilen, solange eine Bedingung True ist. Etwas in der Schleife muss sich ändern, sonst endet sie nie.'
	},
	docs: ['reference:while', 'types:comparisons'],
	related: ['loops/for-and-range']
} satisfies ModuleMetaInput;
