// Chapter 0 missions: Programs & Python.
import type { Mission } from '../types.ts';

const noteToSelf: Mission = {
	id: 'start-note-to-self',
	chapter: 'start',
	kind: 'io',
	title: { en: 'A note on the fridge', de: 'Ein Zettel am Kühlschrank' },
	task: {
		en: `Write a program that prints this note, line by line, exactly as shown:

\`\`\`
Shopping list
- bread
- milk
- 6 eggs
\`\`\`

The first line is already there. Each line of the note needs its own \`print\`.`,
		de: `Schreib ein Programm, das diesen Zettel Zeile für Zeile genau so ausgibt:

\`\`\`
Shopping list
- bread
- milk
- 6 eggs
\`\`\`

Die erste Zeile steht schon da. Jede Zeile des Zettels braucht ein eigenes \`print\`.`
	},
	starter: String.raw`print("Shopping list")
`,
	solution: String.raw`print("Shopping list")
print("- bread")
print("- milk")
print("- 6 eggs")
`,
	hints: [
		{
			en: 'Python runs the lines from top to bottom, and every `print(...)` writes one line.',
			de: 'Python führt die Zeilen von oben nach unten aus, und jedes `print(...)` schreibt eine Zeile.'
		},
		{
			en: 'The text goes in quotes, including the dash and the space: `print("- bread")`.',
			de: 'Der Text steht in Anführungszeichen, samt Strich und Leerzeichen: `print("- bread")`.'
		}
	],
	success: {
		en: 'Four instructions, run in order, four lines of output. That is a whole program.',
		de: 'Vier Anweisungen, der Reihe nach ausgeführt, vier Zeilen Ausgabe. Das ist ein ganzes Programm.'
	},
	cases: [{ stdout: 'Shopping list\n- bread\n- milk\n- 6 eggs\n' }]
};

const fixTheError: Mission = {
	id: 'start-fix-the-error',
	chapter: 'start',
	kind: 'io',
	title: { en: 'Fix the error', de: 'Behebe den Fehler' },
	task: {
		en: `This program should print two reminders, but it stops with an error. Run it, read the last line of the error message and the line number it names, then fix the program so that it prints:

\`\`\`
Water the plants
Feed the cat
\`\`\``,
		de: `Dieses Programm soll zwei Erinnerungen ausgeben, bricht aber mit einem Fehler ab. Führ es aus, lies die letzte Zeile der Fehlermeldung und die Zeilennummer darin, und korrigiere dann das Programm, sodass es Folgendes ausgibt:

\`\`\`
Water the plants
Feed the cat
\`\`\``
	},
	starter: String.raw`print("Water the plants")
Print("Feed the cat")
`,
	solution: String.raw`print("Water the plants")
print("Feed the cat")
`,
	hints: [
		{
			en: 'The message says `NameError` and names line 2: Python doesn’t know a name used on that line.',
			de: 'Die Meldung sagt `NameError` und nennt Zeile 2: Python kennt einen Namen in dieser Zeile nicht.'
		},
		{
			en: 'Python tells capital and small letters apart: `Print` and `print` are two different names.',
			de: 'Python unterscheidet Groß- und Kleinbuchstaben: `Print` und `print` sind zwei verschiedene Namen.'
		}
	],
	success: {
		en: 'The first line ran before the error: a program runs up to the line that fails. The last line of the message names the kind of error, the line number tells you where to look.',
		de: 'Die erste Zeile lief noch vor dem Fehler: Ein Programm läuft bis zu der Zeile, die scheitert. Die letzte Zeile der Meldung nennt die Art des Fehlers, die Zeilennummer sagt dir, wo du suchen musst.'
	},
	cases: [{ stdout: 'Water the plants\nFeed the cat\n' }]
};

export default [noteToSelf, fixTheError];
