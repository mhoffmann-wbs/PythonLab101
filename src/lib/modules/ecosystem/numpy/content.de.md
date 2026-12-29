<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Du hast an vier Nachmittagen die Temperatur in Grad Celsius gemessen, und eine Freundin möchte sie in
Fahrenheit. Mit einer Liste musst du die Werte einzeln durchgehen, in einer Schleife oder einer
List Comprehension. Mit **numpy** (sprich "Nam-Pai") schreibst du die Rechnung einmal hin, für alle Werte
gleichzeitig. Auf diesem Paket bauen fast alle Werkzeuge für Zahlen und Daten in Python auf, auch pandas
und scikit-learn.

numpy gehört nicht zur Standardbibliothek. Es ist ein **Paket von Dritten**: Andere Leute schreiben es,
und du installierst es mit `python -m pip install numpy` in einem Terminal von PyPI. Die Python-Felder
auf dieser Seite haben es schon: Wenn du zum ersten Mal Code ausführst, der es importiert, lädt die Seite
es herunter, und das dauert ein paar Sekunden. Seine eigene Dokumentation findest du auf numpy.org.

## Ein Array

Das zentrale Objekt von numpy ist das **Array**: eine Reihe von Werten, die alle denselben Typ haben,
meist Zahlen. Du erzeugst eines aus einer Liste mit `np.array(...)`:

<PythonPanel code={examples.convert} />

- `import numpy as np` importiert das Paket unter dem kurzen Namen `np`. Das ist das `as`, das du von
  Importen kennst, und `np` ist der Name, den alle verwenden, in Tutorials und in Antworten, die du im
  Netz findest.
- `np.array([18.5, 21.0, 23.5, 19.0])` erzeugt ein Array aus der Liste. `print` schreibt es ohne Kommas:
  `[18.5 21.  23.5 19. ]`. `21.` ist numpys kurze Schreibweise für `21.0`, und die Leerzeichen richten
  die Zahlen untereinander aus.
- `temps * 9 / 5 + 32` rechnet mit **jedem** Wert, und das Ergebnis ist ein neues Array:
  `[65.3 69.8 74.3 66.2]`. Keine Schleife, kein `for`. numpy nennt das eine **vektorisierte** Operation:
  eine Operation für das ganze Array.

Vergleiche es mit der Version für Listen, die eine Comprehension braucht und eine Liste mit Kommas
ausgibt:

<PythonPanel code={examples.listWay} />

Für vier Werte ist beides in Ordnung. Für eine Million Werte ist die numpy-Version um ein Vielfaches
schneller, weil numpy die Schleife in schnellem kompiliertem Code ausführt statt in Python, Wert für
Wert.

## Zusammenfassungen und Bedingungen

Ein Array hat Methoden, die es zusammenfassen, und ein Vergleich liefert ein Array aus `True` und
`False`:

<PythonPanel code={examples.summary} />

- `temps.mean()` ist der Mittelwert, `20.5`; `temps.max()` und `temps.min()` sind `23.5` und `18.5`.
- `temps > 20` vergleicht jeden Wert mit 20 und liefert `[False  True  True False]`, einen
  Wahrheitswert pro Temperatur. So ein Array aus Wahrheitswerten heißt **Maske**.
- `temps[temps > 20]` setzt die Maske in eckige Klammern und behält die Werte, bei denen die Maske
  `True` ist: `[21.  23.5]`, die beiden warmen Nachmittage. Genau dieses Muster siehst du in pandas
  wieder, wenn du Zeilen einer Tabelle auswählst.

<Predict code={examples.predict} output={'[1, 2, 3, 1, 2, 3]\n[2 4 6]\n'}>

Dasselbe `* 2`, einmal mit einer Liste und einmal mit einem Array. Was geben die beiden Zeilen aus?

</Predict>

Bei zwei Arrays gleicher Länge arbeitet ein Operator **paarweise**: der erste Wert mit dem ersten, der
zweite mit dem zweiten. Preise mal Mengen ergibt, was jeder Artikel kostet, und `.sum()` zählt es
zusammen:

<PythonPanel code={examples.bill} />

Die erste Zeile ist `[5. 4. 6.]`: 2.5 · 2, 4.0 · 1 und 1.2 · 5. Die zweite ist die Summe, `15.0`.

<TryThis>

- Ändere im Feld mit den Zusammenfassungen `temps[temps > 20]` in `temps[temps < 20]`. Jetzt erscheint
  `[18.5 19. ]`, die beiden kühleren Nachmittage.
- Führe `print([1, 2, 3] + [4, 5, 6])` aus und dann `print(np.array([1, 2, 3]) + np.array([4, 5, 6]))` (mit
  dem Import). Die Listen-Version klebt die Listen zu `[1, 2, 3, 4, 5, 6]` zusammen; die Array-Version
  addiert die Paare und gibt `[5 7 9]` aus.

</TryThis>

## Häufige Fehler

- **Erwarten, dass sich eine Liste wie ein Array verhält.** `[1, 2, 3] * 2` wiederholt die Liste, und `+`
  hängt zwei Listen aneinander. Nur Arrays rechnen mit jedem Wert. Für eine Liste nimmst du eine
  Comprehension (oder <DocLink doc="sum" /> für eine Summe).
- **`and` oder `or` zwischen zwei Bedingungen auf Arrays schreiben.** `temps[temps > 19 and temps < 23]`
  bricht ab mit `ValueError: The truth value of an array with more than one element is ambiguous.`, weil
  `and` einen einzigen Wahrheitswert erwartet, kein ganzes Array. numpy nimmt `&` (und) und `|` (oder),
  mit Klammern um jeden Vergleich: `temps[(temps > 19) & (temps < 23)]` ergibt `[21.]`.
- **Typen in einem Array mischen.** Alle Werte eines Arrays haben einen Typ. `np.array([1, "two", 3])`
  macht aus jedem Wert einen String: `['1' 'two' '3']`, und Rechnen damit scheitert.
- **Den Import vergessen.** Ohne `import numpy as np` oben bricht `np.array(...)` ab mit
  `NameError: name 'np' is not defined`.

**Merke:** Das Array von numpy ist eine Reihe von Werten eines Typs. Rechnen und Vergleiche wirken auf
jeden Wert auf einmal (`temps * 9 / 5 + 32`, `temps > 20`), zwei Arrays verbinden sich paarweise,
`.mean()`, `.max()` und `.sum()` fassen zusammen, und eine Maske in eckigen Klammern behält die Werte, die
du willst. Schreib `import numpy as np` und nimm `&` und `|` zwischen Bedingungen.
