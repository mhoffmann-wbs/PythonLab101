// Chapter 12 missions: Functional tools. A check is one expression; checks run one after the other
// in the program's globals, so `(spend := make_budget(50))(20)` in one check keeps `spend` for the next.
import type { Mission } from '../types.ts';

const leaderboard: Mission = {
	id: 'functional-leaderboard',
	chapter: 'functional',
	kind: 'function',
	title: { en: 'A leaderboard', de: 'Eine Bestenliste' },
	task: {
		en: `Write a function \`leaderboard(points)\`. It gets a dict from player names to points and returns the list of names, the most points first. Players with the same points are listed in alphabetical order.

\`\`\`
leaderboard({"cy": 3, "bob": 5, "ann": 3})  # ['bob', 'ann', 'cy']
\`\`\``,
		de: `Schreib eine Funktion \`leaderboard(points)\`. Sie bekommt ein Dictionary von Spielernamen zu Punkten und gibt die Liste der Namen zurück, die meisten Punkte zuerst. Spieler mit gleich vielen Punkten stehen in alphabetischer Reihenfolge.

\`\`\`
leaderboard({"cy": 3, "bob": 5, "ann": 3})  # ['bob', 'ann', 'cy']
\`\`\``
	},
	starter: String.raw`def leaderboard(points):
    return sorted(points, key=lambda name: points[name], reverse=True)
`,
	solution: String.raw`def leaderboard(points):
    return sorted(points, key=lambda name: (-points[name], name))
`,
	hints: [
		{
			en: 'The starter puts `bob` first, but then `cy` before `ann`: players with the same points keep the order they have in the dict, and `reverse=True` does not sort them by name.',
			de: 'Das Startprogramm setzt `bob` richtig nach vorn, aber dann `cy` vor `ann`: Spieler mit gleich vielen Punkten behalten ihre Reihenfolge aus dem Dictionary, und `reverse=True` sortiert sie nicht nach Namen.'
		},
		{
			en: 'A key can be a tuple: tuples are compared item by item, so `(points, name)` sorts by points first and by name for a tie. But the points should go down while the names go up.',
			de: 'Ein Schlüssel kann ein Tupel sein: Tupel werden Element für Element verglichen, also sortiert `(points, name)` zuerst nach Punkten und bei Gleichstand nach Namen. Aber die Punkte sollen absteigen, die Namen aufsteigen.'
		},
		{
			en: 'Sort without `reverse` and use the negative points: `key=lambda name: (-points[name], name)`. `-5` comes before `-3`.',
			de: 'Sortiere ohne `reverse` und nimm die negativen Punkte: `key=lambda name: (-points[name], name)`. `-5` kommt vor `-3`.'
		}
	],
	success: {
		en: 'One key function decides the whole order: a tuple sorts by its first item and breaks ties with the next one, and a minus sign turns "most first" into "smallest first".',
		de: 'Eine Schlüsselfunktion bestimmt die ganze Reihenfolge: Ein Tupel sortiert nach seinem ersten Element und entscheidet Gleichstände mit dem nächsten, und ein Minuszeichen macht aus „die meisten zuerst“ „die kleinsten zuerst“.'
	},
	checks: [
		{ call: 'leaderboard({"cy": 3, "bob": 5, "ann": 3})', expect: "['bob', 'ann', 'cy']" },
		{ call: 'leaderboard({"zoe": 1, "max": 1, "eva": 1})', expect: "['eva', 'max', 'zoe']" },
		{ call: 'leaderboard({"kim": 2, "lou": 7})', expect: "['lou', 'kim']" },
		{ call: 'leaderboard({})', expect: '[]' }
	]
};

const budget: Mission = {
	id: 'functional-budget',
	chapter: 'functional',
	kind: 'function',
	title: { en: 'A spending budget', de: 'Ein Ausgabenbudget' },
	task: {
		en: `Write a function \`make_budget(limit)\` that returns a function \`spend(amount)\`. \`spend\` takes the amount from what is left of the budget and returns what is left now. If the amount is more than what is left, nothing is spent and \`spend\` returns what is left. Each budget keeps its own money.

\`\`\`
spend = make_budget(50)
spend(20)  # 30
spend(40)  # 30 (too much: nothing spent)
spend(30)  # 0
\`\`\``,
		de: `Schreib eine Funktion \`make_budget(limit)\`, die eine Funktion \`spend(amount)\` zurückgibt. \`spend\` nimmt den Betrag von dem, was vom Budget übrig ist, und gibt zurück, was jetzt noch übrig ist. Ist der Betrag größer als der Rest, wird nichts ausgegeben und \`spend\` gibt den Rest zurück. Jedes Budget hat sein eigenes Geld.

\`\`\`
spend = make_budget(50)
spend(20)  # 30
spend(40)  # 30 (zu viel: nichts ausgegeben)
spend(30)  # 0
\`\`\``
	},
	starter: String.raw`def make_budget(limit):
    def spend(amount):
        left = limit
        if amount <= left:
            left -= amount
        return left

    return spend
`,
	solution: String.raw`def make_budget(limit):
    left = limit

    def spend(amount):
        nonlocal left
        if amount <= left:
            left -= amount
        return left

    return spend
`,
	hints: [
		{
			en: 'In the starter, `spend(20)` gives `30`, but `spend(30)` then gives `20`: every call starts again with `left = limit`, so nothing is remembered between calls.',
			de: 'Im Startprogramm gibt `spend(20)` zwar `30`, aber danach gibt `spend(30)` `20`: Jeder Aufruf fängt wieder mit `left = limit` an, also bleibt zwischen den Aufrufen nichts erhalten.'
		},
		{
			en: 'Make `left` a variable of `make_budget`, not of `spend`: then it lives in a cell that the returned function keeps.',
			de: 'Mach `left` zu einer Variable von `make_budget`, nicht von `spend`: Dann liegt sie in einer Zelle, die die zurückgegebene Funktion behält.'
		},
		{
			en: '`spend` assigns to `left` (`left -= amount`), so it needs `nonlocal left` as its first line; without it Python makes a new local `left`.',
			de: '`spend` weist `left` etwas zu (`left -= amount`), braucht also `nonlocal left` als erste Zeile; ohne das legt Python ein neues lokales `left` an.'
		}
	],
	success: {
		en: '`left` lives in a cell of the closure `spend`: it survives between calls, and each `make_budget()` call makes a new cell, so two budgets never share money.',
		de: '`left` liegt in einer Zelle der Closure `spend`: Es überlebt zwischen den Aufrufen, und jeder Aufruf von `make_budget()` erzeugt eine neue Zelle, also teilen sich zwei Budgets nie das Geld.'
	},
	checks: [
		{ call: '(spend := make_budget(50))(20)', expect: '30' },
		{ call: 'spend(40)', expect: '30' },
		{ call: 'spend(30)', expect: '0' },
		{ call: '(other := make_budget(10))(4)', expect: '6' },
		{ call: 'spend(1)', expect: '0' },
		{ call: 'other(6)', expect: '0' }
	]
};

const batches: Mission = {
	id: 'functional-batches',
	chapter: 'functional',
	kind: 'function',
	title: { en: 'In batches', de: 'In Portionen' },
	task: {
		en: `Write a generator function \`batches(items, size)\`. It hands out the items in lists of \`size\` items each, in order. The last list may be shorter, but it must not be lost.

\`\`\`
list(batches([1, 2, 3, 4, 5], 2))  # [[1, 2], [3, 4], [5]]
\`\`\``,
		de: `Schreib eine Generatorfunktion \`batches(items, size)\`. Sie liefert die Elemente in Listen mit je \`size\` Elementen, der Reihe nach. Die letzte Liste darf kürzer sein, aber sie darf nicht verloren gehen.

\`\`\`
list(batches([1, 2, 3, 4, 5], 2))  # [[1, 2], [3, 4], [5]]
\`\`\``
	},
	starter: String.raw`def batches(items, size):
    batch = []
    for item in items:
        batch.append(item)
        if len(batch) == size:
            yield batch
            batch = []
`,
	solution: String.raw`def batches(items, size):
    batch = []
    for item in items:
        batch.append(item)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch
`,
	hints: [
		{
			en: 'The starter gives `[[1, 2], [3, 4]]`: the `5` is collected in `batch`, but the loop ends before `batch` is full, so it is never handed out.',
			de: 'Das Startprogramm liefert `[[1, 2], [3, 4]]`: Die `5` landet zwar in `batch`, aber die Schleife endet, bevor `batch` voll ist, also wird sie nie geliefert.'
		},
		{
			en: 'After the loop, `batch` holds whatever is left over. Hand it out too, but only if it is not empty.',
			de: 'Nach der Schleife hält `batch` den Rest. Liefere ihn auch, aber nur, wenn er nicht leer ist.'
		},
		{
			en: 'Add `if batch:` and `yield batch` after the `for` loop, at the indentation of `for`.',
			de: 'Füge nach der `for`-Schleife `if batch:` und `yield batch` hinzu, auf der Einrückung von `for`.'
		}
	],
	success: {
		en: 'The generator pauses after every full batch and hands out the rest at the end; with no rest, it simply runs out of values.',
		de: 'Der Generator pausiert nach jeder vollen Portion und liefert am Ende den Rest; ohne Rest gehen ihm einfach die Werte aus.'
	},
	checks: [
		{ call: 'list(batches([1, 2, 3, 4, 5], 2))', expect: '[[1, 2], [3, 4], [5]]' },
		{ call: 'list(batches([1, 2, 3, 4], 2))', expect: '[[1, 2], [3, 4]]' },
		{ call: 'list(batches("abc", 5))', expect: "[['a', 'b', 'c']]" },
		{ call: 'list(batches([], 3))', expect: '[]' },
		{ call: 'type(batches([1, 2], 1)).__name__', expect: "'generator'" }
	]
};

export default [leaderboard, budget, batches];
