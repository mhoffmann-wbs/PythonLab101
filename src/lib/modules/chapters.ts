import type { Localized } from '#lib/i18n/langs.ts';

export interface Chapter {
	id: string;
	number: number;
	title: Localized;
	summary: Localized;
}

/** Chapter order here is the order in navigation and on the start page. Numbered from 0. */
export const chapters: Chapter[] = [
	{
		id: 'start',
		number: 0,
		title: { en: 'Programs & Python', de: 'Programme & Python' },
		summary: {
			en: 'What a program is, how Python runs it, and how to read its error messages.',
			de: 'Was ein Programm ist, wie Python es ausführt und wie du seine Fehlermeldungen liest.'
		}
	},
	{
		id: 'values',
		number: 1,
		title: { en: 'Values & variables', de: 'Werte & Variablen' },
		summary: {
			en: 'Numbers, text and truth values; names that point to them; input and conversion.',
			de: 'Zahlen, Text und Wahrheitswerte; Namen, die auf sie zeigen; Eingabe und Umwandlung.'
		}
	},
	{
		id: 'decisions',
		number: 2,
		title: { en: 'Decisions', de: 'Entscheidungen' },
		summary: {
			en: 'Compare values and let the program choose a path with if, elif and else.',
			de: 'Werte vergleichen und das Programm mit if, elif und else einen Weg wählen lassen.'
		}
	},
	{
		id: 'loops',
		number: 3,
		title: { en: 'Loops', de: 'Schleifen' },
		summary: {
			en: 'Repeat work with while and for, and control it with break and continue.',
			de: 'Arbeit mit while und for wiederholen und mit break und continue steuern.'
		}
	},
	{
		id: 'text',
		number: 4,
		title: { en: 'Working with text', de: 'Mit Text arbeiten' },
		summary: {
			en: 'Index and slice strings, use their methods, and format output.',
			de: 'Strings indizieren und schneiden, ihre Methoden nutzen und Ausgaben formatieren.'
		}
	},
	{
		id: 'lists',
		number: 5,
		title: { en: 'Lists', de: 'Listen' },
		summary: {
			en: 'Ordered collections you can change, and why two names can share one list.',
			de: 'Geordnete, veränderbare Sammlungen, und warum zwei Namen eine Liste teilen können.'
		}
	},
	{
		id: 'collections',
		number: 6,
		title: { en: 'Tuples, sets & dicts', de: 'Tupel, Sets & Dicts' },
		summary: {
			en: 'Fixed records, unique values and lookups by key, nested into real data.',
			de: 'Feste Datensätze, eindeutige Werte und Nachschlagen per Schlüssel, verschachtelt zu echten Daten.'
		}
	},
	{
		id: 'functions',
		number: 7,
		title: { en: 'Functions', de: 'Funktionen' },
		summary: {
			en: 'Split a problem into named steps: parameters, return values, scope, recursion.',
			de: 'Ein Problem in benannte Schritte zerlegen: Parameter, Rückgabewerte, Gültigkeitsbereiche, Rekursion.'
		}
	},
	{
		id: 'errors',
		number: 8,
		title: { en: 'Exceptions', de: 'Ausnahmen' },
		summary: {
			en: 'When something goes wrong at runtime: catch it with try and except.',
			de: 'Wenn zur Laufzeit etwas schiefgeht: mit try und except abfangen.'
		}
	},
	{
		id: 'stdlib',
		number: 9,
		title: { en: 'The standard library', de: 'Die Standardbibliothek' },
		summary: {
			en: 'Import modules and use the batteries Python ships with: math, random, datetime, collections.',
			de: 'Module importieren und die mitgelieferten Werkzeuge nutzen: math, random, datetime, collections.'
		}
	},
	{
		id: 'files-data',
		number: 10,
		title: { en: 'Files & data formats', de: 'Dateien & Datenformate' },
		summary: {
			en: 'Read and write text files, CSV and JSON, find paths, and match patterns with re.',
			de: 'Textdateien, CSV und JSON lesen und schreiben, Pfade finden und Muster mit re suchen.'
		}
	},
	{
		id: 'objects',
		number: 11,
		title: { en: 'Classes & objects', de: 'Klassen & Objekte' },
		summary: {
			en: 'Everything is an object: write your own classes with attributes, methods and inheritance.',
			de: 'Alles ist ein Objekt: eigene Klassen mit Attributen, Methoden und Vererbung schreiben.'
		}
	},
	{
		id: 'functional',
		number: 12,
		title: { en: 'Functional tools', de: 'Funktionale Werkzeuge' },
		summary: {
			en: 'Comprehensions, lambda, map and filter, closures and generators.',
			de: 'Comprehensions, lambda, map und filter, Closures und Generatoren.'
		}
	},
	{
		id: 'craft',
		number: 13,
		title: { en: 'Robust code', de: 'Robuster Code' },
		summary: {
			en: 'Raise your own exceptions, split code into modules and packages, and test it.',
			de: 'Eigene Ausnahmen auslösen, Code in Module und Pakete aufteilen und ihn testen.'
		}
	},
	{
		id: 'ecosystem',
		number: 14,
		title: { en: 'The Python ecosystem', de: 'Das Python-Ökosystem' },
		summary: {
			en: 'What numpy, pandas, matplotlib, requests and scikit-learn are for, with a first taste of each.',
			de: 'Wofür numpy, pandas, matplotlib, requests und scikit-learn da sind, mit einer ersten Kostprobe.'
		}
	},
	{
		id: 'on-your-computer',
		number: 15,
		title: { en: 'Python on your computer', de: 'Python auf deinem Computer' },
		summary: {
			en: 'Install Python, run scripts, use an editor and notebooks, and manage packages with venv and pip.',
			de: 'Python installieren, Skripte ausführen, Editor und Notebooks nutzen und Pakete mit venv und pip verwalten.'
		}
	}
];
