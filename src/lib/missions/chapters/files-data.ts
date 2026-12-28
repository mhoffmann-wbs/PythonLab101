// Chapter 10 missions: Files & data formats.
import type { Mission } from '../types.ts';

const shoppingList: Mission = {
	id: 'files-data-shopping-list',
	chapter: 'files-data',
	kind: 'io',
	title: { en: 'A tidy shopping list', de: 'Eine aufgeräumte Einkaufsliste' },
	task: {
		en: `The file \`shopping.txt\` holds a shopping list, one item per line. Some lines are empty and some items have spaces around them. Read the file and print every item with its number, then how many items there are:

\`\`\`
1. bread
2. milk
3. eggs
4. apples
4 items
\`\`\``,
		de: `Die Datei \`shopping.txt\` enthält eine Einkaufsliste, einen Eintrag pro Zeile. Manche Zeilen sind leer, und manche Einträge haben Leerzeichen drumherum. Lies die Datei und gib jeden Eintrag mit seiner Nummer aus, danach, wie viele Einträge es sind:

\`\`\`
1. bread
2. milk
3. eggs
4. apples
4 items
\`\`\``
	},
	starter: String.raw`with open("shopping.txt", encoding="utf-8") as f:
    for line in f:
        print(line)
`,
	solution: String.raw`count = 0
with open("shopping.txt", encoding="utf-8") as f:
    for line in f:
        item = line.strip()
        if item:
            count += 1
            print(f"{count}. {item}")
print(count, "items")
`,
	hints: [
		{
			en: 'Every line you read ends with `"\\n"`, and `print` adds another one: that is where the blank lines in the output come from.',
			de: 'Jede gelesene Zeile endet mit `"\\n"`, und `print` hängt noch eins an: Daher kommen die Leerzeilen in der Ausgabe.'
		},
		{
			en: '`line.strip()` removes the spaces and the `"\\n"`. An empty line becomes `""`, which counts as false in an `if`.',
			de: '`line.strip()` entfernt die Leerzeichen und das `"\\n"`. Eine leere Zeile wird zu `""`, und das zählt in einem `if` als falsch.'
		},
		{
			en: 'Keep a counter that starts at 0 and grows by one for every item that is not empty; print it with the item, and once more after the loop.',
			de: 'Führe einen Zähler, der bei 0 beginnt und bei jedem nicht leeren Eintrag um eins wächst; gib ihn mit dem Eintrag aus und nach der Schleife noch einmal.'
		}
	],
	success: {
		en: 'Read, strip, skip the empty ones: most text files you meet need exactly this clean-up before the real work starts.',
		de: 'Lesen, säubern, Leeres überspringen: Die meisten Textdateien brauchen genau diese Aufräumarbeit, bevor die eigentliche Arbeit beginnt.'
	},
	files: { 'shopping.txt': 'bread\n\n  milk \neggs\n\napples\n' },
	cases: [{ stdout: '1. bread\n2. milk\n3. eggs\n4. apples\n4 items\n' }]
};

const playerTotal: Mission = {
	id: 'files-data-player-total',
	chapter: 'files-data',
	kind: 'function',
	title: { en: 'Points per player', de: 'Punkte pro Person' },
	task: {
		en: `The file \`scores.csv\` lists games: who played, which game, and the points. Write a function \`total_points(player)\` that returns the sum of that player's points as a whole number, and \`0\` for a name that is not in the file.

\`\`\`
total_points("Ada")  # 17
total_points("Dan")  # 0
\`\`\``,
		de: `Die Datei \`scores.csv\` listet Spiele auf: wer gespielt hat, welches Spiel und die Punkte. Schreib eine Funktion \`total_points(player)\`, die die Summe der Punkte dieser Person als ganze Zahl zurückgibt, und \`0\` für einen Namen, der nicht in der Datei steht.

\`\`\`
total_points("Ada")  # 17
total_points("Dan")  # 0
\`\`\``
	},
	starter: String.raw`import csv


def total_points(player):
    total = 0
    with open("scores.csv", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            if row["player"] == player:
                total = total + row["points"]
    return total
`,
	solution: String.raw`import csv


def total_points(player):
    total = 0
    with open("scores.csv", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            if row["player"] == player:
                total = total + int(row["points"])
    return total
`,
	hints: [
		{
			en: 'The starter stops with a `TypeError`. Which type does `row["points"]` have?',
			de: 'Das Startprogramm hält mit einem `TypeError` an. Welchen Typ hat `row["points"]`?'
		},
		{
			en: 'Every value the csv module reads is a string, even `"12"`. Turn it into a number with `int()` before adding it.',
			de: 'Jeder Wert, den das csv-Modul liest, ist ein String, auch `"12"`. Wandle ihn mit `int()` in eine Zahl um, bevor du addierst.'
		}
	],
	success: {
		en: 'A CSV file is text, so its numbers arrive as strings. Converting them is the first step of almost every calculation on a table.',
		de: 'Eine CSV-Datei ist Text, also kommen ihre Zahlen als Strings an. Sie umzuwandeln ist der erste Schritt fast jeder Rechnung mit einer Tabelle.'
	},
	files: {
		'scores.csv': 'player,game,points\nAda,chess,12\nBen,chess,7\nAda,go,5\nCleo,go,9\nBen,go,3\n'
	},
	checks: [
		{ call: 'total_points("Ada")', expect: '17' },
		{ call: 'total_points("Ben")', expect: '10' },
		{ call: 'total_points("Cleo")', expect: '9' },
		{ call: 'total_points("Dan")', expect: '0' }
	]
};

const volume: Mission = {
	id: 'files-data-volume',
	chapter: 'files-data',
	kind: 'io',
	title: { en: 'Save a setting', de: 'Eine Einstellung speichern' },
	task: {
		en: `The file \`settings.json\` keeps an app's settings. Read it with \`json.load\`, ask for the new volume with \`input()\` (a whole number), print the old and the new volume as below, and save the settings back to the file with \`json.dump(settings, f, indent=2)\`. The other settings stay as they are.

\`\`\`
Volume: 5 -> 8
\`\`\``,
		de: `Die Datei \`settings.json\` speichert die Einstellungen einer App. Lies sie mit \`json.load\`, frag mit \`input()\` nach der neuen Lautstärke (eine ganze Zahl), gib die alte und die neue Lautstärke wie unten aus und speichere die Einstellungen mit \`json.dump(settings, f, indent=2)\` zurück in die Datei. Die anderen Einstellungen bleiben, wie sie sind.

\`\`\`
Volume: 5 -> 8
\`\`\``
	},
	starter: String.raw`import json

with open("settings.json", encoding="utf-8") as f:
    settings = json.load(f)
print(settings)
`,
	solution: String.raw`import json

with open("settings.json", encoding="utf-8") as f:
    settings = json.load(f)
new = int(input())
print(f"Volume: {settings['volume']} -> {new}")
settings["volume"] = new
with open("settings.json", "w", encoding="utf-8") as f:
    json.dump(settings, f, indent=2)
`,
	hints: [
		{
			en: 'After `json.load`, `settings` is an ordinary dict: `settings["volume"]` reads the volume and `settings["volume"] = new` changes it.',
			de: 'Nach `json.load` ist `settings` ein gewöhnliches Dict: `settings["volume"]` liest die Lautstärke, und `settings["volume"] = new` ändert sie.'
		},
		{
			en: '`input()` gives text; `int(input())` gives the number, so the file stores `8` and not `"8"`.',
			de: '`input()` liefert Text; `int(input())` liefert die Zahl, damit die Datei `8` speichert und nicht `"8"`.'
		},
		{
			en: 'Changing the dict does not change the file. Open the file again with `"w"` and write the dict with `json.dump(settings, f, indent=2)`.',
			de: 'Das Dict zu ändern ändert die Datei nicht. Öffne die Datei noch einmal mit `"w"` und schreib das Dict mit `json.dump(settings, f, indent=2)`.'
		}
	],
	success: {
		en: 'Load, change, dump: the settings survive the end of the program, which is what files are for.',
		de: 'Laden, ändern, zurückschreiben: Die Einstellungen überleben das Ende des Programms, und genau dafür gibt es Dateien.'
	},
	files: { 'settings.json': '{"volume": 5, "theme": "light"}\n' },
	cases: [
		{
			stdin: '8\n',
			stdout: 'Volume: 5 -> 8\n',
			writes: { 'settings.json': '{\n  "volume": 8,\n  "theme": "light"\n}' }
		},
		{
			stdin: '0\n',
			stdout: 'Volume: 5 -> 0\n',
			writes: { 'settings.json': '{\n  "volume": 0,\n  "theme": "light"\n}' }
		}
	]
};

const findTimes: Mission = {
	id: 'files-data-find-times',
	chapter: 'files-data',
	kind: 'function',
	title: { en: 'Find the times', de: 'Uhrzeiten finden' },
	task: {
		en: `Write a function \`find_times(text)\` that returns a list of every time in the text written with two digits, a colon and two digits, in the order they appear. Use the \`re\` module.

\`\`\`
find_times("Bus at 07:45, train at 08:10.")  # ['07:45', '08:10']
find_times("No times here")                  # []
\`\`\``,
		de: `Schreib eine Funktion \`find_times(text)\`, die eine Liste aller Uhrzeiten im Text zurückgibt, die mit zwei Ziffern, einem Doppelpunkt und zwei Ziffern geschrieben sind, in der Reihenfolge, in der sie vorkommen. Nutze das Modul \`re\`.

\`\`\`
find_times("Bus at 07:45, train at 08:10.")  # ['07:45', '08:10']
find_times("No times here")                  # []
\`\`\``
	},
	starter: String.raw`import re


def find_times(text):
    return text.split()
`,
	solution: String.raw`import re


def find_times(text):
    return re.findall(r"\d\d:\d\d", text)
`,
	hints: [
		{
			en: '`re.findall(pattern, text)` returns every piece of the text that matches the pattern, as a list of strings.',
			de: '`re.findall(pattern, text)` gibt jedes Stück des Texts, das zum Muster passt, als Liste von Strings zurück.'
		},
		{
			en: '`\\d` stands for one digit. Write the pattern as a raw string, `r"..."`, so the backslashes stay as typed.',
			de: '`\\d` steht für eine Ziffer. Schreib das Muster als Raw-String, `r"..."`, damit die Backslashes so bleiben, wie du sie tippst.'
		},
		{
			en: 'Two digits, a colon, two digits: `r"\\d\\d:\\d\\d"`.',
			de: 'Zwei Ziffern, ein Doppelpunkt, zwei Ziffern: `r"\\d\\d:\\d\\d"`.'
		}
	],
	success: {
		en: 'One short pattern instead of a loop over every character: that is what regular expressions are good at.',
		de: 'Ein kurzes Muster statt einer Schleife über jedes Zeichen: Genau dafür sind reguläre Ausdrücke gut.'
	},
	checks: [
		{ call: 'find_times("Bus at 07:45, train at 08:10.")', expect: "['07:45', '08:10']" },
		{ call: 'find_times("No times here")', expect: '[]' },
		{ call: 'find_times("Open 09:00-17:30")', expect: "['09:00', '17:30']" },
		{ call: 'find_times("Meet at 9:30 or 10:15")', expect: "['10:15']" }
	]
};

export default [shoppingList, playerTotal, volume, findTimes];
