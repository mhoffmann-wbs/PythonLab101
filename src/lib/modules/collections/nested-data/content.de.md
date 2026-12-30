<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import specs from './traces.ts';
	import traces from './traces.generated.json';
</script>

Eine Liste hält viele Dinge der Reihe nach, ein Dict hält Werte unter Namen. Echte Daten brauchen
beides zugleich: ein Regal voller Bücher, jedes mit Titel, Jahr und Bewertung. Container können
andere Container enthalten, du **verschachtelst** sie also. Die häufigste Form ist eine **Liste von
Dicts**, eine Tabelle aus **Datensätzen** (englisch **records**): Jedes Dict ist ein Datensatz
(eine Zeile), die Schlüssel sind die Spalten, und jeder Datensatz hat dieselben Schlüssel. Daten aus
dem Web (JSON) und Datentabellen haben genau diese Form, und spätere Kapitel lesen solche Daten aus
Dateien.

## Eine Liste von Dicts

<PythonPanel code={examples.books} />

Die Liste steht über mehrere Zeilen, ein Dict pro Zeile; das erlaubt Python innerhalb von
Klammern. Zwei Schritte führen zu einem Wert: `books[1]` wählt den zweiten Datensatz, ein Dict,
und `["title"]` wählt dann ein Feld dieses Dicts, also ist `books[1]["title"]` gleich `Emma`. Lies
es von links nach rechts, wie `grid[row][col]` bei einer Liste von Listen.
Siehe <DocLink doc="reference:subscriptions" /> und <DocLink doc="tutorial:dictionaries" />.

Das Programm gibt `Emma` aus, dann eine Zeile pro Buch (`Dune 1965`, `Emma 1815`,
`Ulysses 1922`). Die Schleife über die Liste liefert pro Runde einen Datensatz, also funktioniert
`book["title"]` in der Schleife. Die List Comprehension mit einer Bedingung auf einem Feld behält
die Titel der gut bewerteten Bücher und gibt `['Dune', 'Ulysses']` aus,
siehe <DocLink doc="tutorial:list-comprehensions" />. Die letzte Schleife **summiert** ein Feld: `total`
beginnt bei `0` und addiert jede Bewertung, endet bei `12`, und `total / len(books)` gibt den
Durchschnitt aus, `4.0`.

<Predict code={examples.predict} output={"[{'n': 10}, {'n': 20}]\n"}>

Die Schleifenvariable `row` ist pro Runde ein Datensatz, und `row["n"] = row["n"] * 10` setzt
ein Feld davon. Was zeigt das letzte `print`?

</Predict>

## Ein Dict, zwei Namen

Der Speicher zeigt, was eine Liste von Dicts wirklich ist: Die Liste enthält die Dicts nicht, sie
**zeigt** auf sie. Jeder Datensatz ist ein eigenes Dict-Objekt, und die Liste hält je einen Pfeil
darauf. Wer einen Datensatz aus der Liste nimmt, bekommt also einen weiteren Namen für dasselbe
Dict, keine Kopie. Drück → oder **Abspielen** und beobachte die Pfeile.

<StepPlayer spec={specs.records} trace={traces.traces.records} />

Achte auf diese Schritte:

- Nach der ersten Anweisung gibt es eine Liste und **zwei** getrennte Dicts, und die Liste hat
  einen Pfeil auf jedes. `books[1]["title"]` folgt dem zweiten Pfeil und dann dem Schlüssel
  `title`.
- `record = books[0]` erzeugt kein neues Dict. `record` zeigt auf dasselbe Dict wie der erste
  Platz der Liste.
- `record["rating"] = 5` ändert dieses Dict, also gibt `books[0]["rating"]` jetzt `5` aus: Die
  Liste wurde nie angefasst, aber das Dict, auf das sie zeigt. Das ist das Aliasing von Listen,
  eine Ebene tiefer.
- Die Schleife gibt `book` zuerst das erste, dann das zweite Dict, wodurch die Summe `5 + 3 = 8`
  wird.

<TryThis>

- Klick auf **Code bearbeiten**, füg vor `total = 0` die Zeile
  `books.append({"title": "Ulysses", "rating": 5})` ein und lass die Schritte erneut laufen. Ein
  drittes Dict erscheint im Speicher, und die Summe wird `13`.
- Ändere im Python-Feld oben `>= 4` in `>= 3` und führ es aus. Die Liste der guten Titel enthält
  jetzt alle drei Bücher.

</TryThis>

## Ein Dict von Listen

Die andere Richtung funktioniert genauso: ein Dict, dessen Werte Listen sind, zum Beispiel ein
Kursname und die Leute darin.

<PythonPanel code={examples.groups} />

`groups["a"]` ist die Liste unter dem Schlüssel `a`, also hängt `groups["a"].append("Di")` an
diese Liste an Ort und Stelle etwas an. Das Programm gibt `{'a': ['Ann', 'Bo', 'Di'], 'b': ['Cy']}`
aus, dann `3`, dann `Cy`. `groups["b"][0]` ist das erste Element der Liste unter `b`. Jede Tiefe
geht: Lies jede Ebene von links nach rechts, ein `[...]` pro Schritt.

Eine Liste von Datensätzen nach einem ihrer Schlüssel zu sortieren, etwa die Bücher nach Jahr,
braucht noch ein Werkzeug: `sorted` muss erfahren, welchen Wert jedes Dicts es vergleichen soll. Das
ist eine Funktion, die du `sorted` als `key=` übergibst, und Kapitel 12 zeigt, wie:
`sorted(books, key=lambda book: book["year"])`.

## Datensätze gruppieren

Ein Dict von Listen baust du auch, wenn du Datensätze **gruppierst**: alle Namen pro Stadt, alle
Verkäufe pro Tag. Beginne mit einem leeren Dict. Nimm für jeden Datensatz den Wert, nach dem du
gruppierst, lege beim ersten Auftauchen dieses Werts eine leere Liste an, und hänge an seine Liste
an:

<StepPlayer spec={specs.grouping} trace={traces.traces.grouping} />

Achte auf diese Schritte:

- Bei Ann ist `city` gleich `'Oslo'`, noch kein Schlüssel, also legt `by_city["Oslo"] = []` eine
  neue, leere Liste im Speicher an, und `append` legt `'Ann'` hinein.
- Bei Bo ist auch `'Rome'` neu, und eine zweite Liste erscheint.
- Bei Cy ist `'Oslo'` schon ein Schlüssel: Der ▶ überspringt die Zeile mit `[]`, und `'Cy'` kommt
  in die vorhandene Liste, neben `'Ann'`.

Das Programm gibt `{'Oslo': ['Ann', 'Cy'], 'Rome': ['Bo']}` aus. Sind die Gruppen gebaut, fasst
eine Schleife über `items()` jede zusammen:

<PythonPanel code={examples.grouping} />

Die letzten beiden Zeilen sind `Oslo 2 ['Ann', 'Cy']` und `Rome 1 ['Bo']`. Die Bibliothek pandas,
im Kapitel über das Python-Ökosystem, erledigt dieses Aufteilen und Zusammenfassen in einem Schritt namens `groupby`;
diese Schleife ist, was sie dir abnimmt.

## Häufige Fehler

- **Ein Schlüssel, den es nicht gibt.** `books[1]["titel"]` bricht mit `KeyError: 'titel'` ab, und
  `groups["c"].append("Di")` ebenso mit `KeyError: 'c'`. Prüf den Schlüssel und seine
  Schreibweise, oder teste vorher mit `in`.
- **Anhängen, bevor die Liste existiert.** Ohne die Zeilen mit `if city not in by_city:` bricht
  `by_city[city].append(...)` schon beim ersten Datensatz mit `KeyError: 'Oslo'` ab: Es gibt noch
  keine Liste, an die man anhängen könnte.
- **Einen Schlüssel auf die Liste anwenden.** `books["title"]` gibt
  `TypeError: list indices must be integers or slices, not str`. Die Liste will eine Position, das
  Dict darin den Schlüssel: `books[0]["title"]`.
- **Glauben, `record = books[0]` kopiert.** Wer `record` ändert, ändert auch den Datensatz in der
  Liste.
- **Ein Dict mehrfach.** `rows = [{"n": 0}] * 2` macht eine Liste, die zweimal auf **dasselbe**
  Dict zeigt, also ändert `rows[0]["n"] = 1` auch `rows[1]`: Beide zeigen `{'n': 1}`. Baue jeden
  Datensatz einzeln.
- **Datensätze mit verschiedenen Schlüsseln.** Heißt es in einem Dict `"rating"` und in einem
  anderen `"score"`, scheitert eine Schleife über `book["rating"]` am zweiten. Gib jedem
  Datensatz dieselben Schlüssel.

**Merke:** Container lassen sich verschachteln: Eine Liste von Dicts ist eine Tabelle mit einem
Dict pro Datensatz und denselben Schlüsseln in jedem, ein Dict von Listen gruppiert Elemente unter
Namen: Leg beim ersten Auftauchen eines Schlüssels eine leere Liste an, dann häng an. Lies von links nach rechts, ein `[...]` pro Ebene (`books[1]["title"]`). Der äußere
Container hält Pfeile auf die inneren Objekte, also ist ein aus der Liste genommener Datensatz
dasselbe Dict, und seine Änderung ändert den Inhalt der Liste.
