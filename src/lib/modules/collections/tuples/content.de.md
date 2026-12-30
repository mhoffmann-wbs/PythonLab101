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

Manche Dinge gehören zusammen und ändern sich nie: Ein Datum ist ein Jahr, ein Monat und ein Tag,
ein Punkt auf der Karte ein x und ein y, eine Farbe ein Rot-, ein Grün- und ein Blauwert. Eine
Liste könnte sie halten, aber eine Liste lädt dazu ein, Elemente hinzuzufügen und zu entfernen,
und hier wäre das ein Fehler. Python hat für einen festen Datensatz einen eigenen Wert: das
**Tupel** (englisch **tuple**). Es wird in <DocLink doc="tutorial:tuples" /> beschrieben.

## Ein Tupel schreiben und lesen

Ein Tupel schreibst du mit runden Klammern und Kommas: `date = (2026, 12, 28)`. Es ist geordnet
wie eine Liste, also funktioniert alles, was du übers Lesen kennst, genauso: ein Index (`date[0]`,
`date[-1]`), ein Ausschnitt (`date[1:]`, wieder ein Tupel), `len(date)` und `in`. Ein ausgegebenes
Tupel erscheint mit runden Klammern.

Das **Komma** macht das Tupel, nicht die Klammern. `point = 3, 4` ist ebenfalls ein Tupel. Das
zählt an den Rändern: `(5)` ist nur die Zahl 5 in Klammern, also braucht ein Tupel mit einem
Element ein Komma am Ende, `(5,)`, und `()` ist das leere Tupel.

Die letzten beiden Zeilen des Programms unten zeigen die zweite Verwendung eines Tupels: das
**Auspacken** (englisch **unpacking**). `year, month, day = date` nimmt die drei Elemente
auseinander und gibt jedem der Reihe nach einen eigenen Namen.

<PythonPanel code={examples.date} />

Die Ausgabe ist `2026 28`, dann `(12, 28)`, dann `3 True`, dann `28.12.2026`.

<Predict code={examples.predict} output={"3 1 2\n"}>

Drei Namen werden rechts in der zweiten Zeile eingepackt und links in einem Schritt wieder
ausgepackt. Was zeigt das `print`?

</Predict>

## Ein Tupel lässt sich nicht ändern

Ein Tupel ist **unveränderbar** (englisch **immutable**): Ist es einmal da, bleiben seine
Elemente, wie sie sind (siehe <DocLink doc="glossary:immutable" />; auch Zahlen und Texte sind
unveränderbar). Es gibt kein `append` und keine Zuweisung an ein Element. Für einen anderen
Datensatz baust du ein neues Tupel und lässt den Namen darauf zeigen. Drück → oder **Abspielen**
und schau zu.

<StepPlayer spec={specs.record} trace={traces.traces.record} />

Achte auf diese Schritte:

- `date = (2026, 12, 28)` legt ein Tupel-Objekt im Speicher an, und `date` zeigt darauf.
- `year, month, day = date` macht drei Namen, die auf die drei **Elemente** zeigen. Es gibt
  weiterhin nur ein Tupel, und `date` zeigt noch darauf.
- `next_day = (year, month, day + 1)` baut ein **zweites** Tupel. Das erste bleibt unberührt, und
  `date` zeigt weiter `(2026, 12, 28)`; `print(next_day)` zeigt `(2026, 12, 29)`.
- `a, b = b, a` vertauscht zwei Namen. Python packt zuerst die rechte Seite zu `(b, a)` ein, mit den
  alten Werten, und packt es erst dann in `a` und `b` aus. Danach ist `a` gleich 2 und `b` gleich 1.
  Ohne Tupel bräuchtest du einen dritten Namen, der zwischendurch einen Wert hält.

<TryThis>

- Füge im Panel oben nach der ersten Zeile `date[0] = 2027` ein. Python bricht ab mit
  `TypeError: 'tuple' object does not support item assignment`.
- Ändere die Auspack-Zeile zu `year, month = date`. Es bricht ab mit
  `ValueError: too many values to unpack (expected 2, got 3)`. Anzahl der Namen und der Elemente
  müssen übereinstimmen.

</TryThis>

## Tupel oder Liste?

Nimm ein **Tupel** für einen festen Datensatz, in dem jede Position ihre eigene Bedeutung hat
(Jahr, Monat, Tag) und die Länge gleich bleibt. Nimm eine **Liste** für eine Sammlung, die wächst
und schrumpft und deren Elemente alle dieselbe Art Ding sind (Einkäufe, Punktzahlen). Ein Tupel
entsteht auch, wenn du Werte mit Kommas trennst, und mit `list(date)` und `tuple(items)` wandelst
du das eine ins andere um. Der Typ ist als <DocLink doc="tuple" /> dokumentiert, die Operationen,
die er mit Listen teilt, in <DocLink doc="types:tuple" />.

## Das erste Element und der Rest

Beim Auspacken brauchst du so viele Namen, wie es Elemente gibt, außer ein Name hat einen Stern.
`name, *scores = row` gibt das erste Element an `name`, und der Name mit Stern sammelt **den ganzen
Rest**, egal wie viele Elemente es sind. Der Stern darf an jeder Stelle stehen, aber nur einmal:
`*others, last = row` nimmt das letzte Element. Siehe <DocLink doc="reference:assignment" />.

<PythonPanel code={examples.starred} />

Die Ausgabe ist `Ann [9, 7, 8]`, dann `8`, dann `5 []`. Der Name mit Stern bekommt immer eine
**Liste**, auch wenn rechts ein Tupel steht, und eine leere Liste, wenn nichts übrig bleibt. Das ist
praktisch für eine Datenzeile, deren erstes Element eine Beschriftung ist und deren übrige Elemente
Werte sind.

## Häufige Fehler

- **Ein Tupel ändern wollen.** `date[0] = 2027` gibt den `TypeError` von oben, und
  `date.append(1)` gibt `AttributeError: 'tuple' object has no attribute 'append'`. Bau ein neues
  Tupel, zum Beispiel `date = (2027,) + date[1:]`, oder nimm gleich eine Liste.
  Siehe <DocLink doc="TypeError" />.
- **Das Komma vergessen.** `(5)` ist die Zahl 5, und `type((5))` ist `int`. Schreib `(5,)`.
- **In die falsche Anzahl Namen auspacken.** Zu wenige Namen geben
  `ValueError: too many values to unpack (expected 2, got 3)`, zu viele geben
  `ValueError: not enough values to unpack (expected 3, got 2)`.
  Siehe <DocLink doc="ValueError" />.
- **Zwei Sterne in einem Auspacken.** `a, *b, *c = 1, 2, 3` wird abgelehnt, bevor etwas läuft:
  `SyntaxError: multiple starred expressions in assignment`. Python wüsste nicht, wo `b` endet.
- **Ein zu großer Index.** `date[5]` gibt `IndexError: tuple index out of range`.

**Merke:** Ein Tupel, geschrieben `(a, b, c)`, ist ein geordneter Datensatz, der sich nicht ändern
lässt: Du liest es wie eine Liste, aber du ersetzt es, statt es zu verändern. Das Komma macht es,
ein Tupel mit einem Element ist also `(5,)`. Auspacken, `x, y = point`, gibt jedem Element einen
Namen, und `a, b = b, a` vertauscht zwei Namen. `first, *rest = row` gibt dem
ersten Element einen Namen und den Rest als Liste.
