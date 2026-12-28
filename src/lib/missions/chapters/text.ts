// Chapter 4 missions: Working with text. Lists and functions come later, so these are all programs (`io`).
import type { Mission } from '../types.ts';

const initials: Mission = {
	id: 'text-initials',
	chapter: 'text',
	kind: 'io',
	title: { en: 'Initials', de: 'Initialen' },
	task: {
		en: `Read a first name and a last name, typed on one line with one space between them. Print the initials as capitals, each followed by a dot. For \`grace hopper\`:

\`\`\`
G.H.
\`\`\`

Spaces typed before or after the name don't count.`,
		de: `Lies einen Vornamen und einen Nachnamen ein, in einer Zeile getippt, mit einem Leerzeichen dazwischen. Gib die Initialen als Großbuchstaben aus, jede mit einem Punkt dahinter. Für \`grace hopper\`:

\`\`\`
G.H.
\`\`\`

Leerzeichen vor oder nach dem Namen zählen nicht.`
	},
	starter: String.raw`name = input("Name: ")
print(name[0] + ".")
`,
	solution: String.raw`name = input("Name: ").strip().upper()
space = name.find(" ")
print(name[0] + "." + name[space + 1] + ".")
`,
	hints: [
		{
			en: 'The second initial is the character right after the space. `name.find(" ")` gives the index of the space.',
			de: 'Die zweite Initiale ist das Zeichen direkt nach dem Leerzeichen. `name.find(" ")` gibt den Index des Leerzeichens.'
		},
		{
			en: 'Clean the input first: `strip()` removes the spaces around it and `upper()` makes the letters capitals. Methods chain: `input().strip().upper()`.',
			de: 'Räum die Eingabe zuerst auf: `strip()` entfernt die Leerzeichen drumherum, und `upper()` macht Großbuchstaben. Methoden lassen sich verketten: `input().strip().upper()`.'
		},
		{
			en: 'With `space = name.find(" ")`, print `name[0] + "." + name[space + 1] + "."`.',
			de: 'Mit `space = name.find(" ")` gib `name[0] + "." + name[space + 1] + "."` aus.'
		}
	],
	success: {
		en: 'Clean, then search, then index: `strip`, `upper` and `find` turn a messy line into exactly the two characters you need.',
		de: 'Erst aufräumen, dann suchen, dann indizieren: `strip`, `upper` und `find` machen aus einer unordentlichen Zeile genau die zwei Zeichen, die du brauchst.'
	},
	cases: [
		{ stdin: 'grace hopper\n', stdout: 'G.H.\n' },
		{ stdin: 'Ada Lovelace\n', stdout: 'A.L.\n' },
		{ stdin: '  alan turing \n', stdout: 'A.T.\n' },
		{ stdin: 'Bo Li\n', stdout: 'B.L.\n' }
	]
};

const receiptLine: Mission = {
	id: 'text-receipt-line',
	chapter: 'text',
	kind: 'io',
	title: { en: 'A receipt line', de: 'Eine Kassenzeile' },
	task: {
		en: `Read an item and its price, each on its own line. Print one receipt line: the item left-aligned in 10 characters, then the price right-aligned in 8 characters with two decimals. For \`Tea\` and \`2.5\`:

\`\`\`
Tea           2.50
\`\`\``,
		de: `Lies einen Artikel und seinen Preis ein, jedes in einer eigenen Zeile. Gib eine Kassenzeile aus: den Artikel linksbündig in 10 Zeichen, dann den Preis rechtsbündig in 8 Zeichen mit zwei Nachkommastellen. Für \`Tea\` und \`2.5\`:

\`\`\`
Tea           2.50
\`\`\``
	},
	starter: String.raw`item = input("Item: ")
price = float(input("Price: "))
print(item, price)
`,
	solution: String.raw`item = input("Item: ")
price = float(input("Price: "))
print(f"{item:<10}{price:>8.2f}")
`,
	hints: [
		{
			en: 'An f-string puts both values into one text, and a format spec after a colon decides how each one looks.',
			de: 'Ein f-String setzt beide Werte in einen Text, und eine Formatangabe nach einem Doppelpunkt bestimmt, wie jeder aussieht.'
		},
		{
			en: '`<10` fills to a width of 10 with the value on the left, `>8` to 8 with the value on the right, and `.2f` gives two decimals.',
			de: '`<10` füllt auf eine Breite von 10 mit dem Wert links, `>8` auf 8 mit dem Wert rechts, und `.2f` gibt zwei Nachkommastellen.'
		},
		{
			en: '`print(f"{item:<10}{price:>8.2f}")`, with no space between the two fields.',
			de: '`print(f"{item:<10}{price:>8.2f}")`, ohne Leerzeichen zwischen den beiden Feldern.'
		}
	],
	success: {
		en: 'Fixed widths are what makes columns: every line built this way has its price ending at the same place.',
		de: 'Feste Breiten machen Spalten: Bei jeder so gebauten Zeile endet der Preis an derselben Stelle.'
	},
	cases: [
		{ stdin: 'Tea\n2.5\n', stdout: 'Tea           2.50\n' },
		{ stdin: 'Cake\n3\n', stdout: 'Cake          3.00\n' },
		{ stdin: 'Sandwich\n12.456\n', stdout: 'Sandwich     12.46\n' },
		{ stdin: 'Jam\n1234.5\n', stdout: 'Jam        1234.50\n' }
	]
};

const yesNo: Mission = {
	id: 'text-yes-no',
	chapter: 'text',
	kind: 'io',
	title: { en: 'Yes or no', de: 'Ja oder nein' },
	task: {
		en: `A program asks "Continue?". Read the answer and print:

- \`Continuing\` for \`yes\` or \`y\`,
- \`Stopped\` for \`no\` or \`n\`,
- \`Please answer yes or no\` for anything else.

Capitals and spaces around the answer don't matter: \` YES \` counts as \`yes\`.`,
		de: `Ein Programm fragt „Continue?“. Lies die Antwort ein und gib aus:

- \`Continuing\` für \`yes\` oder \`y\`,
- \`Stopped\` für \`no\` oder \`n\`,
- \`Please answer yes or no\` für alles andere.

Großbuchstaben und Leerzeichen um die Antwort spielen keine Rolle: \` YES \` zählt als \`yes\`.`
	},
	starter: String.raw`answer = input("Continue? ")
if answer == "yes":
    print("Continuing")
else:
    print("Stopped")
`,
	solution: String.raw`answer = input("Continue? ").strip().lower()
if answer == "yes" or answer == "y":
    print("Continuing")
elif answer == "no" or answer == "n":
    print("Stopped")
else:
    print("Please answer yes or no")
`,
	hints: [
		{
			en: 'Clean the answer once, right after reading it: `strip()` for the spaces and `lower()` for the capitals. Then every comparison can use lower case.',
			de: 'Räum die Antwort einmal auf, gleich nach dem Einlesen: `strip()` für die Leerzeichen und `lower()` für die Großbuchstaben. Dann können alle Vergleiche Kleinbuchstaben verwenden.'
		},
		{
			en: 'Three outcomes need `if`, `elif` and `else`. Each of the first two checks two words with `or`.',
			de: 'Drei Ergebnisse brauchen `if`, `elif` und `else`. Die ersten beiden prüfen je zwei Wörter mit `or`.'
		},
		{
			en: '`answer = input("Continue? ").strip().lower()`, then `if answer == "yes" or answer == "y":`, `elif answer == "no" or answer == "n":` and `else:`.',
			de: '`answer = input("Continue? ").strip().lower()`, dann `if answer == "yes" or answer == "y":`, `elif answer == "no" or answer == "n":` und `else:`.'
		}
	],
	success: {
		en: 'Cleaning input in one place, right where it is read, keeps every later comparison simple.',
		de: 'Eingaben an einer Stelle aufzuräumen, gleich beim Einlesen, hält jeden späteren Vergleich einfach.'
	},
	cases: [
		{ stdin: 'yes\n', stdout: 'Continuing\n' },
		{ stdin: ' YES \n', stdout: 'Continuing\n' },
		{ stdin: 'n\n', stdout: 'Stopped\n' },
		{ stdin: 'No\n', stdout: 'Stopped\n' },
		{ stdin: 'maybe\n', stdout: 'Please answer yes or no\n' }
	]
};

export default [initials, receiptLine, yesNo];
