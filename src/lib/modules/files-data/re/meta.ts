import type { ModuleMetaInput } from '#lib/modules/registry.ts';

export default {
	order: 50,
	title: { en: 'Finding patterns: re', de: 'Muster finden: re' },
	summary: {
		en: 'Describe the shape of a piece of text with a small pattern, such as "digits, a colon, digits", then find it, pull parts out of it, check a whole input against it or replace it, for example to read times from a delivery log.',
		de: 'Beschreibe die Form eines Textstücks mit einem kleinen Muster, etwa "Ziffern, Doppelpunkt, Ziffern", und finde es, hole Teile heraus, prüfe eine ganze Eingabe dagegen oder ersetze es, zum Beispiel um Uhrzeiten aus einem Lieferprotokoll zu lesen.'
	},
	docs: [
		'lib:re',
		're.syntax',
		're.search',
		're.fullmatch',
		're.findall',
		're.sub',
		're.Match.group',
		'howto:regex',
		'reference:string-literals',
		'AttributeError'
	],
	related: ['text/string-methods', 'text/text-checks', 'files-data/text-files']
} satisfies ModuleMetaInput;
