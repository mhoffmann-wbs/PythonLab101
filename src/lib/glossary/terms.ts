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
	},
	{
		id: 'variable',
		term: { en: 'variable', de: 'Variable' },
		definition: {
			en: 'A name that points to a value in memory, such as price after price = 3. It keeps that value until the name is assigned again.',
			de: 'Ein Name, der auf einen Wert im Speicher zeigt, etwa price nach price = 3. Er behält diesen Wert, bis dem Namen neu zugewiesen wird.'
		},
		modules: ['values/variables-and-names'],
		docs: ['reference:naming'],
		see: ['assignment', 'object']
	},
	{
		id: 'assignment',
		term: { en: 'assignment', de: 'Zuweisung' },
		definition: {
			en: 'name = value: Python works out the value on the right, then lets the name on the left point to it. Assigning again moves the name to the new value; other names keep theirs.',
			de: 'name = wert: Python rechnet den Wert rechts aus und lässt dann den Namen links auf ihn zeigen. Eine neue Zuweisung setzt den Namen auf den neuen Wert um; andere Namen behalten ihren.'
		},
		modules: ['values/variables-and-names'],
		docs: ['reference:assignment'],
		see: ['variable']
	},
	{
		id: 'object',
		term: { en: 'object', de: 'Objekt' },
		definition: {
			en: 'A value in memory. Every value in Python is an object with a type; names point to objects, and two names can point to the same one.',
			de: 'Ein Wert im Speicher. Jeder Wert in Python ist ein Objekt mit einem Typ; Namen zeigen auf Objekte, und zwei Namen können auf dasselbe zeigen.'
		},
		modules: ['values/variables-and-names'],
		docs: ['reference:objects'],
		see: ['variable', 'type']
	},
	{
		id: 'type',
		term: { en: 'type', de: 'Typ' },
		definition: {
			en: 'The kind of a value, which decides what you can do with it: str for text, int for whole numbers, float for numbers with a decimal point. type(value) tells you.',
			de: 'Die Art eines Werts; sie bestimmt, was du damit tun kannst: str für Text, int für ganze Zahlen, float für Zahlen mit Dezimalpunkt. type(wert) verrät sie.'
		},
		modules: ['values/input-and-conversion'],
		docs: ['type', 'types:numeric'],
		see: ['string', 'type-conversion']
	},
	{
		id: 'type-conversion',
		term: { en: 'type conversion', de: 'Typumwandlung' },
		definition: {
			en: 'Making a value of another type from a value: int("36") gives the number 36, float("3.5") gives 3.5, str(42) gives the text "42".',
			de: 'Aus einem Wert einen Wert eines anderen Typs machen: int("36") ergibt die Zahl 36, float("3.5") ergibt 3.5, str(42) ergibt den Text "42".'
		},
		modules: ['values/input-and-conversion'],
		docs: ['int', 'float', 'str'],
		see: ['type', 'input']
	},
	{
		id: 'input',
		term: { en: 'input()', de: 'input()' },
		definition: {
			en: 'Shows a prompt, waits for a typed line and returns it, always as a string, even if it holds only digits.',
			de: 'Zeigt einen Prompt an, wartet auf eine getippte Zeile und gibt sie zurück, immer als String, auch wenn sie nur Ziffern enthält.'
		},
		modules: ['values/input-and-conversion'],
		docs: ['input'],
		see: ['type-conversion']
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
