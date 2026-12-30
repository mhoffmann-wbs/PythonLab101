// Chapter 5 missions: Lists. Functions come in chapter 7, so these are all programs (`io`).
import type { Mission } from '../types.ts';

const topThree: Mission = {
	id: 'lists-top-three',
	chapter: 'lists',
	kind: 'io',
	title: { en: 'Top three', de: 'Die besten drei' },
	task: {
		en: `Someone types the points of a game, one whole number per line. The list ends with the line \`done\`. Print the three highest scores, the highest first, one per line. For \`40\`, \`75\`, \`12\`, \`90\`, \`60\`, \`done\`:

\`\`\`
90
75
60
\`\`\`

With fewer than three scores, print all of them, the highest first.`,
		de: `Jemand tippt die Punkte eines Spiels ein, eine ganze Zahl pro Zeile. Die Liste endet mit der Zeile \`done\`. Gib die drei höchsten Punktzahlen aus, die höchste zuerst, eine pro Zeile. Für \`40\`, \`75\`, \`12\`, \`90\`, \`60\`, \`done\`:

\`\`\`
90
75
60
\`\`\`

Bei weniger als drei Punktzahlen gib alle aus, die höchste zuerst.`
	},
	starter: String.raw`scores = []
line = input("Score: ")
while line != "done":
    scores.append(int(line))
    line = input("Score: ")
for score in scores:
    print(score)
`,
	solution: String.raw`scores = []
line = input("Score: ")
while line != "done":
    scores.append(int(line))
    line = input("Score: ")
for score in sorted(scores, reverse=True)[:3]:
    print(score)
`,
	hints: [
		{
			en: 'The starter already collects the scores in a list. What is missing is the order and the limit of three.',
			de: 'Das Startprogramm sammelt die Punktzahlen schon in einer Liste. Es fehlen die Reihenfolge und die Grenze von drei.'
		},
		{
			en: '`sorted(scores, reverse=True)` is a new list from the highest to the lowest. A slice `[:3]` takes its first three items, and it never fails on a shorter list.',
			de: '`sorted(scores, reverse=True)` ist eine neue Liste von der höchsten zur niedrigsten. Ein Slice `[:3]` nimmt ihre ersten drei Elemente und schlägt bei einer kürzeren Liste nie fehl.'
		},
		{
			en: 'Loop over `sorted(scores, reverse=True)[:3]` instead of `scores`.',
			de: 'Lauf über `sorted(scores, reverse=True)[:3]` statt über `scores`.'
		}
	],
	success: {
		en: 'Sort, then slice: a slice that reaches past the end simply stops there, so one line handles two, three or a hundred scores.',
		de: 'Erst sortieren, dann schneiden: Ein Slice, der über das Ende hinausreicht, hört dort einfach auf, deshalb schafft eine Zeile zwei, drei oder hundert Punktzahlen.'
	},
	cases: [
		{ stdin: '40\n75\n12\n90\n60\ndone\n', stdout: '90\n75\n60\n' },
		{ stdin: '5\n30\ndone\n', stdout: '30\n5\n' },
		{ stdin: '7\n7\n3\n7\ndone\n', stdout: '7\n7\n7\n' },
		{ stdin: 'done\n', stdout: '' }
	]
};

const undoList: Mission = {
	id: 'lists-undo',
	chapter: 'lists',
	kind: 'io',
	title: { en: 'Packing list with undo', de: 'Packliste mit Rückgängig' },
	task: {
		en: `Build a packing list. Read one line at a time:

- \`done\` ends the input.
- \`undo\` takes the item added last off the list. If the list is empty, nothing happens.
- Any other line is an item: add it at the end.

Then print the list. For \`towel\`, \`hat\`, \`undo\`, \`book\`, \`done\`:

\`\`\`
['towel', 'book']
\`\`\``,
		de: `Bau eine Packliste. Lies eine Zeile nach der anderen:

- \`done\` beendet die Eingabe.
- \`undo\` nimmt das zuletzt hinzugefügte Element wieder von der Liste. Ist die Liste leer, passiert nichts.
- Jede andere Zeile ist ein Element: Häng es hinten an.

Gib dann die Liste aus. Für \`towel\`, \`hat\`, \`undo\`, \`book\`, \`done\`:

\`\`\`
['towel', 'book']
\`\`\``
	},
	starter: String.raw`items = []
line = input("Item: ")
while line != "done":
    items.append(line)
    line = input("Item: ")
print(items)
`,
	solution: String.raw`items = []
line = input("Item: ")
while line != "done":
    if line == "undo":
        if items:
            items.pop()
    else:
        items.append(line)
    line = input("Item: ")
print(items)
`,
	hints: [
		{
			en: 'Right now `undo` lands on the list as an item. Check the line with `if` before you append it.',
			de: 'Im Moment landet `undo` als Element auf der Liste. Prüf die Zeile mit `if`, bevor du sie anhängst.'
		},
		{
			en: '`items.pop()` removes the last item. On an empty list it stops with an `IndexError`, so ask first: an empty list counts as false, so `if items:` is true only when there is something to remove.',
			de: '`items.pop()` entfernt das letzte Element. Bei einer leeren Liste bricht es mit einem `IndexError` ab, also frag vorher: Eine leere Liste zählt als falsch, deshalb ist `if items:` nur wahr, wenn es etwas zu entfernen gibt.'
		},
		{
			en: 'Inside the loop: `if line == "undo":` with `if items: items.pop()` (on two lines), `else:` with `items.append(line)`.',
			de: 'In der Schleife: `if line == "undo":` mit `if items: items.pop()` (auf zwei Zeilen), `else:` mit `items.append(line)`.'
		}
	],
	success: {
		en: 'The list works like a stack of plates: `append` puts one on top, `pop` takes the top one off. Undo in many programs works this way.',
		de: 'Die Liste arbeitet wie ein Tellerstapel: `append` legt einen oben drauf, `pop` nimmt den obersten weg. So funktioniert Rückgängig in vielen Programmen.'
	},
	cases: [
		{ stdin: 'towel\nhat\nundo\nbook\ndone\n', stdout: "['towel', 'book']\n" },
		{ stdin: 'undo\nsocks\ndone\n', stdout: "['socks']\n" },
		{ stdin: 'a\nb\nundo\nundo\nundo\nc\ndone\n', stdout: "['c']\n" },
		{ stdin: 'done\n', stdout: '[]\n' }
	]
};

const aboveAverage: Mission = {
	id: 'lists-above-average',
	chapter: 'lists',
	kind: 'io',
	title: { en: 'Warmer than average', de: 'Wärmer als im Schnitt' },
	task: {
		en: `Read the temperatures of some days, one whole number per line, until the line \`done\`. There is at least one. Print the average, then a list of the temperatures that are above it, in their original order. For \`18\`, \`22\`, \`15\`, \`25\`, \`done\`:

\`\`\`
Average: 20.0
[22, 25]
\`\`\``,
		de: `Lies die Temperaturen einiger Tage ein, eine ganze Zahl pro Zeile, bis zur Zeile \`done\`. Es gibt mindestens eine. Gib den Durchschnitt aus und dann eine Liste der Temperaturen, die darüber liegen, in ihrer ursprünglichen Reihenfolge. Für \`18\`, \`22\`, \`15\`, \`25\`, \`done\`:

\`\`\`
Average: 20.0
[22, 25]
\`\`\``
	},
	starter: String.raw`temps = []
line = input("Temperature: ")
while line != "done":
    temps.append(int(line))
    line = input("Temperature: ")
`,
	solution: String.raw`temps = []
line = input("Temperature: ")
while line != "done":
    temps.append(int(line))
    line = input("Temperature: ")
average = sum(temps) / len(temps)
print("Average:", average)
print([t for t in temps if t > average])
`,
	hints: [
		{
			en: 'The average is the sum divided by the number of values: `sum()` and `len()` do both for a list.',
			de: 'Der Durchschnitt ist die Summe geteilt durch die Anzahl der Werte: `sum()` und `len()` erledigen beides für eine Liste.'
		},
		{
			en: 'For the second line you need a new list with only some of the items: a list comprehension with an `if` at the end.',
			de: 'Für die zweite Zeile brauchst du eine neue Liste mit nur einigen der Elemente: eine List Comprehension mit einem `if` am Ende.'
		},
		{
			en: '`average = sum(temps) / len(temps)`, `print("Average:", average)`, then `print([t for t in temps if t > average])`.',
			de: '`average = sum(temps) / len(temps)`, `print("Average:", average)`, dann `print([t for t in temps if t > average])`.'
		}
	],
	success: {
		en: 'The values are read once and used twice, first for the average and then for the filter. That only works because the list keeps them all.',
		de: 'Die Werte werden einmal gelesen und zweimal verwendet, erst für den Durchschnitt und dann für den Filter. Das geht nur, weil die Liste sie alle aufbewahrt.'
	},
	cases: [
		{ stdin: '18\n22\n15\n25\ndone\n', stdout: 'Average: 20.0\n[22, 25]\n' },
		{ stdin: '10\ndone\n', stdout: 'Average: 10.0\n[]\n' },
		{ stdin: '3\n4\ndone\n', stdout: 'Average: 3.5\n[4]\n' },
		{ stdin: '-2\n5\n-1\n0\ndone\n', stdout: 'Average: 0.5\n[5]\n' }
	]
};

const tidyList: Mission = {
	id: 'lists-tidy-list',
	chapter: 'lists',
	kind: 'io',
	title: { en: 'A tidy list', de: 'Eine aufgeräumte Liste' },
	task: {
		en: `Read one line of items, separated by spaces (sometimes several). Print how many items there are, then the items separated by a comma and a space. For \`  milk   eggs tea \`:

\`\`\`
Items: 3
milk, eggs, tea
\`\`\``,
		de: `Lies eine Zeile mit Dingen ein, getrennt durch Leerzeichen (manchmal mehrere). Gib aus, wie viele Dinge es sind, und dann die Dinge, getrennt durch ein Komma und ein Leerzeichen. Für \`  milk   eggs tea \`:

\`\`\`
Items: 3
milk, eggs, tea
\`\`\``
	},
	starter: String.raw`line = input("Items: ")
`,
	solution: String.raw`line = input("Items: ")
items = line.split()
print("Items:", len(items))
print(", ".join(items))
`,
	hints: [
		{
			en: '`split()` with nothing in the parentheses cuts the line into a list of words and ignores extra spaces.',
			de: '`split()` ohne etwas in den Klammern zerschneidet die Zeile in eine Liste von Wörtern und ignoriert überzählige Leerzeichen.'
		},
		{
			en: '`len()` counts the list. `join` is called on the glue: `", ".join(items)`.',
			de: '`len()` zählt die Liste. `join` wird auf dem Kleber aufgerufen: `", ".join(items)`.'
		}
	],
	success: {
		en: 'Text in, list in the middle, text out: split and join are the two doors between them.',
		de: 'Text hinein, eine Liste dazwischen, Text heraus: split und join sind die beiden Türen dazwischen.'
	},
	cases: [
		{ stdin: '  milk   eggs tea \n', stdout: 'Items: 3\nmilk, eggs, tea\n' },
		{ stdin: 'bread\n', stdout: 'Items: 1\nbread\n' },
		{ stdin: 'a b c d\n', stdout: 'Items: 4\na, b, c, d\n' }
	]
};

export default [topThree, undoList, aboveAverage, tidyList];
