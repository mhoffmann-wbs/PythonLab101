import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Scope', de: 'Gültigkeitsbereich' },
	summary: {
		en: 'Names made in a function are local to its frame. A local name hides a global one; read a global freely, assign it only with global.',
		de: 'Namen, die in einer Funktion entstehen, gehören zu deren Frame. Ein lokaler Name verdeckt einen globalen; lesen darfst du Globales frei, zuweisen nur mit global.'
	},
	docs: ['tutorial:scopes', 'reference:global', 'reference:naming', 'exceptions'],
	related: ['functions/def-and-return', 'values/variables-and-names']
} satisfies ModuleMetaInput;
