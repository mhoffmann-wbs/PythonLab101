// Chapter 6 missions: Tuples, sets & dicts. Functions come in chapter 7, so these are all programs (`io`).
import type { Mission } from '../types.ts';

const voteTally: Mission = {
	id: 'collections-vote-tally',
	chapter: 'collections',
	kind: 'io',
	title: { en: 'Vote tally', de: 'Stimmen auszählen' },
	task: {
		en: `People vote for a name, one vote per line, until the line \`done\`. Print each name with its number of votes, one per line, in the order the names first appeared. For \`Kim\`, \`Lou\`, \`Kim\`, \`Max\`, \`Kim\`, \`done\`:

\`\`\`
Kim 3
Lou 1
Max 1
\`\`\``,
		de: `Leute stimmen für einen Namen ab, eine Stimme pro Zeile, bis zur Zeile \`done\`. Gib jeden Namen mit seiner Stimmenzahl aus, einen pro Zeile, in der Reihenfolge, in der die Namen zuerst vorkamen. Für \`Kim\`, \`Lou\`, \`Kim\`, \`Max\`, \`Kim\`, \`done\`:

\`\`\`
Kim 3
Lou 1
Max 1
\`\`\``
	},
	starter: String.raw`counts = {}
vote = input("Vote: ")
while vote != "done":
    counts[vote] = 1
    vote = input("Vote: ")
for name in counts:
    print(name, counts[name])
`,
	solution: String.raw`counts = {}
vote = input("Vote: ")
while vote != "done":
    counts[vote] = counts.get(vote, 0) + 1
    vote = input("Vote: ")
for name, count in counts.items():
    print(name, count)
`,
	hints: [
		{
			en: 'The starter sets every count to 1, so a second vote for the same name changes nothing. The new count has to build on the old one.',
			de: 'Das Startprogramm setzt jede Zählung auf 1, deshalb ändert eine zweite Stimme für denselben Namen nichts. Die neue Zählung muss auf der alten aufbauen.'
		},
		{
			en: '`counts[vote] + 1` fails for a name seen for the first time. `counts.get(vote, 0)` gives 0 in that case.',
			de: '`counts[vote] + 1` schlägt bei einem Namen fehl, der zum ersten Mal kommt. `counts.get(vote, 0)` gibt in dem Fall 0.'
		},
		{
			en: '`counts[vote] = counts.get(vote, 0) + 1`. A dictionary keeps the order in which keys were added, so the loop at the end already has the right order.',
			de: '`counts[vote] = counts.get(vote, 0) + 1`. Ein Dictionary behält die Reihenfolge, in der die Schlüssel hinzukamen, deshalb hat die Schleife am Ende schon die richtige Reihenfolge.'
		}
	],
	success: {
		en: 'One dictionary counts any number of different names, even ones nobody expected, and remembers the order they came in.',
		de: 'Ein Dictionary zählt beliebig viele verschiedene Namen, auch solche, mit denen niemand gerechnet hat, und merkt sich die Reihenfolge, in der sie kamen.'
	},
	cases: [
		{ stdin: 'Kim\nLou\nKim\nMax\nKim\ndone\n', stdout: 'Kim 3\nLou 1\nMax 1\n' },
		{ stdin: 'Ada\ndone\n', stdout: 'Ada 1\n' },
		{ stdin: 'b\na\nb\na\nb\ndone\n', stdout: 'b 3\na 2\n' },
		{ stdin: 'done\n', stdout: '' }
	]
};

const phoneBook: Mission = {
	id: 'collections-phone-book',
	chapter: 'collections',
	kind: 'io',
	title: { en: 'Phone book', de: 'Telefonbuch' },
	task: {
		en: `The program has a small phone book as a dictionary. Read names, one per line, until the line \`done\`. For each name print its number, or \`unknown\` if the name is not in the book. For \`Ben\`, \`Zoe\`, \`done\`:

\`\`\`
555-0102
unknown
\`\`\``,
		de: `Das Programm hat ein kleines Telefonbuch als Dictionary. Lies Namen ein, einen pro Zeile, bis zur Zeile \`done\`. Gib für jeden Namen seine Nummer aus, oder \`unknown\`, wenn der Name nicht im Buch steht. Für \`Ben\`, \`Zoe\`, \`done\`:

\`\`\`
555-0102
unknown
\`\`\``
	},
	starter: String.raw`book = {"Ana": "555-0101", "Ben": "555-0102", "Cleo": "555-0103"}
name = input("Name: ")
while name != "done":
    print(book[name])
    name = input("Name: ")
`,
	solution: String.raw`book = {"Ana": "555-0101", "Ben": "555-0102", "Cleo": "555-0103"}
name = input("Name: ")
while name != "done":
    print(book.get(name, "unknown"))
    name = input("Name: ")
`,
	hints: [
		{
			en: 'Try the starter with `Zoe`: `book["Zoe"]` stops with a `KeyError`, because the key is not there.',
			de: 'Probier das Startprogramm mit `Zoe`: `book["Zoe"]` bricht mit einem `KeyError` ab, weil es den Schlüssel nicht gibt.'
		},
		{
			en: 'A lookup that gives a fallback value instead of failing is `get(key, default)`. `if name in book:` with an `else` works too.',
			de: 'Ein Nachschlagen, das statt eines Fehlers einen Ersatzwert gibt, ist `get(key, default)`. `if name in book:` mit einem `else` geht auch.'
		},
		{
			en: '`print(book.get(name, "unknown"))`.',
			de: '`print(book.get(name, "unknown"))`.'
		}
	],
	success: {
		en: 'Looking things up by name is what a dictionary is for, and `get` with a default handles the missing ones in one line.',
		de: 'Nachschlagen per Name ist genau das, wofür ein Dictionary da ist, und `get` mit einem Standardwert erledigt die fehlenden in einer Zeile.'
	},
	cases: [
		{ stdin: 'Ben\nZoe\ndone\n', stdout: '555-0102\nunknown\n' },
		{ stdin: 'Ana\nCleo\nAna\ndone\n', stdout: '555-0101\n555-0103\n555-0101\n' },
		{ stdin: 'ana\ndone\n', stdout: 'unknown\n' },
		{ stdin: 'done\n', stdout: '' }
	]
};

const bothParties: Mission = {
	id: 'collections-both-parties',
	chapter: 'collections',
	kind: 'io',
	title: { en: 'At both parties', de: 'Auf beiden Partys' },
	task: {
		en: `Read the guests of a first party, one name per line, until the line \`done\`. Then read the guests of a second party the same way. Print the names of the people who were at **both** parties, in alphabetical order, one per line. If there is nobody, print \`nobody\`. For \`Ana\`, \`Ben\`, \`Cleo\`, \`done\`, \`Cleo\`, \`Dan\`, \`Ana\`, \`done\`:

\`\`\`
Ana
Cleo
\`\`\``,
		de: `Lies die Gäste einer ersten Party ein, einen Namen pro Zeile, bis zur Zeile \`done\`. Lies dann die Gäste einer zweiten Party genauso ein. Gib die Namen der Leute aus, die auf **beiden** Partys waren, alphabetisch sortiert, einen pro Zeile. Gibt es niemanden, gib \`nobody\` aus. Für \`Ana\`, \`Ben\`, \`Cleo\`, \`done\`, \`Cleo\`, \`Dan\`, \`Ana\`, \`done\`:

\`\`\`
Ana
Cleo
\`\`\``
	},
	starter: String.raw`first = set()
name = input("First party: ")
while name != "done":
    first.add(name)
    name = input("First party: ")

second = set()
# read the second party the same way
`,
	solution: String.raw`first = set()
name = input("First party: ")
while name != "done":
    first.add(name)
    name = input("First party: ")

second = set()
name = input("Second party: ")
while name != "done":
    second.add(name)
    name = input("Second party: ")

both = first & second
if both:
    for name in sorted(both):
        print(name)
else:
    print("nobody")
`,
	hints: [
		{
			en: 'Read the second party with a second loop, just like the first. Then you have two sets.',
			de: 'Lies die zweite Party mit einer zweiten Schleife ein, genau wie die erste. Dann hast du zwei Sets.'
		},
		{
			en: 'The people in both sets are the intersection, `first & second`. A set has no fixed order, so loop over `sorted(...)` of it.',
			de: 'Die Leute in beiden Sets sind die Schnittmenge, `first & second`. Ein Set hat keine feste Reihenfolge, deshalb lauf über `sorted(...)` davon.'
		},
		{
			en: 'An empty set counts as false: `if both:` with the loop inside, `else:` with `print("nobody")`.',
			de: 'Ein leeres Set zählt als falsch: `if both:` mit der Schleife darin, `else:` mit `print("nobody")`.'
		}
	],
	success: {
		en: 'A set ignores a name typed twice, `&` does the comparing for you, and `sorted` turns the result into a list in a fixed order.',
		de: 'Ein Set ignoriert einen doppelt getippten Namen, `&` übernimmt das Vergleichen, und `sorted` macht aus dem Ergebnis eine Liste in fester Reihenfolge.'
	},
	cases: [
		{ stdin: 'Ana\nBen\nCleo\ndone\nCleo\nDan\nAna\ndone\n', stdout: 'Ana\nCleo\n' },
		{ stdin: 'Ana\ndone\nBen\ndone\n', stdout: 'nobody\n' },
		{ stdin: 'Zoe\nAmy\nZoe\ndone\nZoe\nAmy\nAmy\ndone\n', stdout: 'Amy\nZoe\n' },
		{ stdin: 'done\ndone\n', stdout: 'nobody\n' }
	]
};

const menuCard: Mission = {
	id: 'collections-menu-card',
	chapter: 'collections',
	kind: 'io',
	title: { en: 'A numbered menu', de: 'Eine nummerierte Karte' },
	task: {
		en: `Read two lines: the dishes, separated by spaces, and then their prices, in the same order. Print a numbered menu, one dish per line, starting at 1. For \`soup salad pasta\` and \`6 6 8\`:

\`\`\`
1. soup 6
2. salad 6
3. pasta 8
\`\`\``,
		de: `Lies zwei Zeilen ein: die Gerichte, getrennt durch Leerzeichen, und dann ihre Preise, in derselben Reihenfolge. Gib eine nummerierte Karte aus, ein Gericht pro Zeile, beginnend bei 1. Für \`soup salad pasta\` und \`6 6 8\`:

\`\`\`
1. soup 6
2. salad 6
3. pasta 8
\`\`\``
	},
	starter: String.raw`dishes = input("Dishes: ").split()
prices = input("Prices: ").split()
`,
	solution: String.raw`dishes = input("Dishes: ").split()
prices = input("Prices: ").split()
for number, (dish, price) in enumerate(zip(dishes, prices), start=1):
    print(f"{number}. {dish} {price}")
`,
	hints: [
		{
			en: '`zip(dishes, prices)` gives pairs of a dish and its price; `enumerate(..., start=1)` numbers anything you loop over, pairs too.',
			de: '`zip(dishes, prices)` gibt Paare aus einem Gericht und seinem Preis; `enumerate(..., start=1)` nummeriert alles, worüber du eine Schleife legst, auch Paare.'
		},
		{
			en: 'Each round of `enumerate(zip(...))` hands you a number and a pair. Take the pair apart with parentheses: `for number, (dish, price) in ...`. A counter that you add 1 to in every round works too.',
			de: 'Jede Runde von `enumerate(zip(...))` gibt dir eine Zahl und ein Paar. Nimm das Paar mit Klammern auseinander: `for number, (dish, price) in ...`. Ein Zähler, zu dem du in jeder Runde 1 addierst, geht auch.'
		},
		{
			en: '`for number, (dish, price) in enumerate(zip(dishes, prices), start=1):`, then `print(f"{number}. {dish} {price}")`.',
			de: '`for number, (dish, price) in enumerate(zip(dishes, prices), start=1):`, dann `print(f"{number}. {dish} {price}")`.'
		}
	],
	success: {
		en: 'zip pairs up what belongs together, enumerate counts along. Neither needs an index.',
		de: 'zip bringt zusammen, was zusammengehört, enumerate zählt mit. Keine der beiden braucht einen Index.'
	},
	cases: [
		{ stdin: 'soup salad pasta\n6 6 8\n', stdout: '1. soup 6\n2. salad 6\n3. pasta 8\n' },
		{ stdin: 'tea\n2.5\n', stdout: '1. tea 2.5\n' },
		{ stdin: 'a b c d\n1 2 3 4\n', stdout: '1. a 1\n2. b 2\n3. c 3\n4. d 4\n' }
	]
};

const byCity: Mission = {
	id: 'collections-by-city',
	chapter: 'collections',
	kind: 'io',
	title: { en: 'Who lives where', de: 'Wer wohnt wo' },
	task: {
		en: `People type their name and their city, separated by a space, one person per line, until the line \`done\`. Print each city with the names of the people who live there, in the order the cities and the names first appeared. For \`Ann Oslo\`, \`Bo Rome\`, \`Cy Oslo\`, \`done\`:

\`\`\`
Oslo: Ann, Cy
Rome: Bo
\`\`\``,
		de: `Leute tippen ihren Namen und ihre Stadt ein, getrennt durch ein Leerzeichen, eine Person pro Zeile, bis zur Zeile \`done\`. Gib jede Stadt mit den Namen der Leute aus, die dort wohnen, in der Reihenfolge, in der Städte und Namen zuerst vorkamen. Für \`Ann Oslo\`, \`Bo Rome\`, \`Cy Oslo\`, \`done\`:

\`\`\`
Oslo: Ann, Cy
Rome: Bo
\`\`\``
	},
	starter: String.raw`by_city = {}
line = input("Name and city: ")
while line != "done":
    name, city = line.split()
    by_city[city] = [name]
    line = input("Name and city: ")
for city, names in by_city.items():
    print(city + ":", ", ".join(names))
`,
	solution: String.raw`by_city = {}
line = input("Name and city: ")
while line != "done":
    name, city = line.split()
    if city not in by_city:
        by_city[city] = []
    by_city[city].append(name)
    line = input("Name and city: ")
for city, names in by_city.items():
    print(city + ":", ", ".join(names))
`,
	hints: [
		{
			en: 'The starter makes a new list with one name for every person, so a second person in the same city replaces the first.',
			de: 'Das Startprogramm macht für jede Person eine neue Liste mit einem Namen, deshalb ersetzt eine zweite Person in derselben Stadt die erste.'
		},
		{
			en: 'Make the empty list only the first time a city turns up (`if city not in by_city:`), and `append` the name every time.',
			de: 'Leg die leere Liste nur beim ersten Auftauchen einer Stadt an (`if city not in by_city:`) und häng den Namen jedes Mal mit `append` an.'
		},
		{
			en: '`if city not in by_city:` with `by_city[city] = []` inside, then `by_city[city].append(name)`.',
			de: '`if city not in by_city:` mit `by_city[city] = []` darin, dann `by_city[city].append(name)`.'
		}
	],
	success: {
		en: 'A dict of lists groups records: one key per city, one list that grows with each person. Counting, totalling or averaging per group starts from the same shape.',
		de: 'Ein Dict von Listen gruppiert Datensätze: ein Schlüssel pro Stadt, eine Liste, die mit jeder Person wächst. Zählen, Summieren oder Mitteln pro Gruppe beginnt mit derselben Form.'
	},
	cases: [
		{ stdin: 'Ann Oslo\nBo Rome\nCy Oslo\ndone\n', stdout: 'Oslo: Ann, Cy\nRome: Bo\n' },
		{ stdin: 'Di Lima\ndone\n', stdout: 'Lima: Di\n' },
		{
			stdin: 'Ed Kyiv\nFay Kyiv\nGus Kyiv\nHal Bern\ndone\n',
			stdout: 'Kyiv: Ed, Fay, Gus\nBern: Hal\n'
		},
		{ stdin: 'done\n', stdout: '' }
	]
};

export default [voteTally, phoneBook, bothParties, menuCard, byCity];
