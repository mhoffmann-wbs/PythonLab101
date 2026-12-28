// Chapter 9 missions: The standard library.
import type { Mission } from '../types.ts';

const circleArea: Mission = {
	id: 'stdlib-circle-area',
	chapter: 'stdlib',
	kind: 'function',
	title: { en: 'Area of a circle', de: 'Fläche eines Kreises' },
	task: {
		en: `Write a function \`circle_area(radius)\` that returns the area of a circle, π · r², **rounded to two digits** after the decimal point. Use π from the \`math\` module, not a number you type in.

\`\`\`
circle_area(1)  # 3.14
circle_area(2)  # 12.57
\`\`\``,
		de: `Schreib eine Funktion \`circle_area(radius)\`, die die Fläche eines Kreises zurückgibt, π · r², **auf zwei Nachkommastellen gerundet**. Nimm π aus dem Modul \`math\`, nicht eine Zahl, die du eintippst.

\`\`\`
circle_area(1)  # 3.14
circle_area(2)  # 12.57
\`\`\``
	},
	starter: String.raw`def circle_area(radius):
    return 3.14 * radius**2
`,
	solution: String.raw`import math


def circle_area(radius):
    return round(math.pi * radius**2, 2)
`,
	hints: [
		{
			en: 'With 3.14 the result for a radius of 2 is 12.56, but the true area is 12.566…, which rounds to 12.57. π has many more digits than 3.14.',
			de: 'Mit 3.14 ist das Ergebnis für den Radius 2 gleich 12.56, die wahre Fläche ist aber 12.566…, gerundet 12.57. π hat viel mehr Stellen als 3.14.'
		},
		{
			en: '`import math` at the top of the program gives you `math.pi`. `round(x, 2)` keeps two digits after the decimal point.',
			de: '`import math` oben im Programm gibt dir `math.pi`. `round(x, 2)` behält zwei Nachkommastellen.'
		},
		{
			en: '`return round(math.pi * radius**2, 2)`.',
			de: '`return round(math.pi * radius**2, 2)`.'
		}
	],
	success: {
		en: '`math.pi` holds π as precisely as a float can. Round only at the end, so the error of a short π never enters the result.',
		de: '`math.pi` enthält π so genau, wie ein Float es kann. Runde erst am Ende, dann gelangt der Fehler eines kurzen π nie ins Ergebnis.'
	},
	checks: [
		{ call: 'circle_area(1)', expect: '3.14' },
		{ call: 'circle_area(2)', expect: '12.57' },
		{ call: 'circle_area(10)', expect: '314.16' },
		{ call: 'circle_area(0)', expect: '0.0' }
	]
};

const dueDate: Mission = {
	id: 'stdlib-due-date',
	chapter: 'stdlib',
	kind: 'function',
	title: { en: 'Due date', de: 'Rückgabedatum' },
	task: {
		en: `A library lends a book on a day given as year, month and day. Write a function \`due_date(year, month, day, days)\` that returns the date \`days\` days later as text, year first:

\`\`\`
due_date(2026, 12, 28, 21)  # '2027-01-18'
due_date(2028, 2, 20, 10)   # '2028-03-01'
\`\`\`

Months of different length and leap years must come out right.`,
		de: `Eine Bibliothek verleiht ein Buch an einem Tag, gegeben als Jahr, Monat und Tag. Schreib eine Funktion \`due_date(year, month, day, days)\`, die das Datum \`days\` Tage später als Text zurückgibt, das Jahr zuerst:

\`\`\`
due_date(2026, 12, 28, 21)  # '2027-01-18'
due_date(2028, 2, 20, 10)   # '2028-03-01'
\`\`\`

Unterschiedlich lange Monate und Schaltjahre müssen stimmen.`
	},
	starter: String.raw`from datetime import date


def due_date(year, month, day, days):
    return date(year, month, day + days).isoformat()
`,
	solution: String.raw`from datetime import date, timedelta


def due_date(year, month, day, days):
    due = date(year, month, day) + timedelta(days=days)
    return due.isoformat()
`,
	hints: [
		{
			en: 'The starter adds the days to the day number: 28 + 21 is 49, and there is no 49 December, so `date` raises a `ValueError`.',
			de: 'Das Startprogramm addiert die Tage zur Tageszahl: 28 + 21 ist 49, und einen 49. Dezember gibt es nicht, deshalb löst `date` einen `ValueError` aus.'
		},
		{
			en: 'Build the start date first, then add a length of time: a date plus a `timedelta` is a date, with months and leap years handled for you.',
			de: 'Bau zuerst das Startdatum und addiere dann eine Zeitspanne: Ein Datum plus ein `timedelta` ist ein Datum, Monate und Schaltjahre werden für dich berücksichtigt.'
		},
		{
			en: '`from datetime import date, timedelta`, then `due = date(year, month, day) + timedelta(days=days)` and `return due.isoformat()`.',
			de: '`from datetime import date, timedelta`, dann `due = date(year, month, day) + timedelta(days=days)` und `return due.isoformat()`.'
		}
	],
	success: {
		en: 'Calendar arithmetic is full of special cases. `date` and `timedelta` know them all, so you never count month lengths yourself.',
		de: 'Kalenderrechnen steckt voller Sonderfälle. `date` und `timedelta` kennen sie alle, du zählst also nie selbst Monatslängen.'
	},
	checks: [
		{ call: 'due_date(2026, 12, 28, 21)', expect: "'2027-01-18'" },
		{ call: 'due_date(2028, 2, 20, 10)', expect: "'2028-03-01'" },
		{ call: 'due_date(2027, 2, 20, 10)', expect: "'2027-03-02'" },
		{ call: 'due_date(2026, 5, 8, 0)', expect: "'2026-05-08'" }
	]
};

const topWord: Mission = {
	id: 'stdlib-top-word',
	chapter: 'stdlib',
	kind: 'function',
	title: { en: 'The most common word', de: 'Das häufigste Wort' },
	task: {
		en: `Write a function \`top_word(text)\` that returns the word that occurs most often in a text. Words are separated by spaces. If several words are equally common, return the one that appears first.

\`\`\`
top_word("the cat and the dog")  # 'the'
top_word("a b b a c")            # 'a'
\`\`\``,
		de: `Schreib eine Funktion \`top_word(text)\`, die das Wort zurückgibt, das in einem Text am häufigsten vorkommt. Wörter sind durch Leerzeichen getrennt. Sind mehrere Wörter gleich häufig, gib das zurück, das zuerst vorkommt.

\`\`\`
top_word("the cat and the dog")  # 'the'
top_word("a b b a c")            # 'a'
\`\`\``
	},
	starter: String.raw`def top_word(text):
    words = text.split()
    return words[0]
`,
	solution: String.raw`from collections import Counter


def top_word(text):
    counts = Counter(text.split())
    return counts.most_common(1)[0][0]
`,
	hints: [
		{
			en: 'The starter always returns the first word. You need to count every word first.',
			de: 'Das Startprogramm gibt immer das erste Wort zurück. Du musst zuerst jedes Wort zählen.'
		},
		{
			en: '`Counter(words)` counts a list in one call, and `most_common(1)` gives a list with one `(word, count)` pair. Ties keep the order in which the words first appeared.',
			de: '`Counter(words)` zählt eine Liste in einem Aufruf, und `most_common(1)` gibt eine Liste mit einem Paar `(Wort, Anzahl)`. Bei Gleichstand bleibt die Reihenfolge, in der die Wörter zuerst vorkamen.'
		},
		{
			en: '`most_common(1)[0]` is the pair, and `[0]` of the pair is the word: `return Counter(text.split()).most_common(1)[0][0]`.',
			de: '`most_common(1)[0]` ist das Paar, und `[0]` des Paars ist das Wort: `return Counter(text.split()).most_common(1)[0][0]`.'
		}
	],
	success: {
		en: '`Counter` does the counting loop for you, and `most_common` the search for the biggest count, ties included.',
		de: '`Counter` erledigt die Zählschleife für dich und `most_common` die Suche nach der größten Anzahl, Gleichstände eingeschlossen.'
	},
	checks: [
		{ call: 'top_word("the cat and the dog")', expect: "'the'" },
		{ call: 'top_word("a b b a c")', expect: "'a'" },
		{ call: 'top_word("x y z z")', expect: "'z'" },
		{ call: 'top_word("one")', expect: "'one'" }
	]
};

export default [circleArea, dueDate, topWord];
