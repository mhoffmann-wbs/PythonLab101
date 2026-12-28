// The glossary (route `[lang=lang]/glossary/`), copied from StatLab101 via PandasLab101.
// Every term names the modules that explain it and, where there is one, the Python docs page.
// Add the terms a module introduces when you build it; pin the definitions' claims in terms.test.ts.
import type { DocRef } from '#lib/docs/python.ts';
import type { Localized } from '#lib/i18n/langs.ts';
import { getModule } from '#lib/modules/registry.ts';

export interface GlossaryTerm {
	/** Stable kebab-case id; used as the anchor (`/glossary/#variable`). */
	id: string;
	term: Localized;
	definition: Localized;
	/** Modules that explain the term, as 'chapter/slug' (1–3). */
	modules: string[];
	/** The Python documentation of the term (built by `docs/python.ts`). */
	docs?: DocRef[];
	/** Ids of related terms. */
	see?: string[];
}

export const terms: GlossaryTerm[] = [
	{
		id: 'function-call',
		term: { en: 'function call', de: 'Funktionsaufruf' },
		definition: {
			en: 'A name followed by parentheses, such as print("hi"): it runs the function with the values in the parentheses (the arguments).',
			de: 'Ein Name mit runden Klammern dahinter, etwa print("hi"): Er führt die Funktion mit den Werten in den Klammern aus (den Argumenten).'
		},
		modules: ['start/first-script'],
		docs: ['print']
	},
	{
		id: 'string',
		term: { en: 'string (str)', de: 'String (str)' },
		definition: {
			en: 'A piece of text: characters between quotes, "like this" or \'like this\'. The quotes are not part of the text.',
			de: 'Ein Stück Text: Zeichen zwischen Anführungszeichen, "so" oder \'so\'. Die Anführungszeichen gehören nicht zum Text.'
		},
		modules: ['start/first-script'],
		docs: ['tutorial:strings']
	},
	{
		id: 'comment',
		term: { en: 'comment', de: 'Kommentar' },
		definition: {
			en: 'Text after a # sign up to the end of the line. Python ignores it; it is a note for the people who read the code.',
			de: 'Text nach einem #-Zeichen bis zum Zeilenende. Python ignoriert ihn; er ist eine Notiz für die Menschen, die den Code lesen.'
		},
		modules: ['start/first-script'],
		docs: ['reference:comments']
	}
];

// Fail the build early if a term links a module or a see-also term that doesn't exist.
const ids = new Set(terms.map((x) => x.id));
for (const x of terms) {
	for (const m of x.modules) {
		const [chapter, slug] = m.split('/');
		if (!getModule(chapter, slug))
			throw new Error(`Glossary term "${x.id}" lists unknown module "${m}"`);
	}
	for (const s of x.see ?? []) {
		if (!ids.has(s)) throw new Error(`Glossary term "${x.id}" lists unknown see-also term "${s}"`);
		if (s === x.id) throw new Error(`Glossary term "${x.id}" lists itself as see-also`);
	}
}
