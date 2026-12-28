import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 40,
	title: { en: 'Input and conversion', de: 'Eingabe und Umwandlung' },
	summary: {
		en: 'input() asks for a line of text. To calculate with it, convert it with int() or float(); str() turns a number back into text.',
		de: 'input() fragt nach einer Textzeile. Zum Rechnen wandelst du sie mit int() oder float() um; str() macht aus einer Zahl wieder Text.'
	},
	docs: ['input', 'int', 'float', 'str', 'types:numeric'],
	related: ['values/variables-and-names']
} satisfies ModuleMetaInput;
