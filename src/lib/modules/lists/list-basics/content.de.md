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

Bisher zeigte jeder Name auf einen einzelnen Wert. Auf einer Einkaufsliste stehen aber vier Dinge,
und du willst nicht vier getrennte Namen. Python hat dafür einen Wert: die **Liste**. Sie hält
beliebig viele Werte in einer festen Reihenfolge, und ein einziger Name zeigt auf sie. Du schreibst
eine Liste mit eckigen Klammern und Kommas: `["milk", "eggs", "bread", "tea"]`. Die Werte in einer
Liste sind ihre **Elemente** (auch **Items** genannt). Eine Liste kann beliebige Werte halten, auch
gemischte wie `["a", 3, True]`, und `[]` ist die leere Liste. Die Einzelheiten stehen in <DocLink doc="tutorial:lists" /> und <DocLink doc="types:list" />.

## Schritt für Schritt durch den Speicher

Eine Liste ist ein Objekt im Speicher. Der Name `shopping` enthält nicht die vier Elemente: Er zeigt
auf die Liste, und die Liste hält die Elemente. Drücke → oder **Abspielen**.

<StepPlayer spec={specs.slice} trace={traces.traces.slice} />

Achte auf diese Schritte:

- Nach der ersten Zeile zeigt `shopping` auf **ein** Listenobjekt, das die vier Elemente hält. Wie die
  Zeichen eines Strings werden sie ab 0 gezählt: Die Nummer eines Elements ist sein Index. `milk` hat Index 0,
  `eggs` 1, `bread` 2 und `tea` 3.
- `shopping[0]` ist das Element mit Index 0, `'milk'`, und `first` zeigt darauf. Ein negativer
  Index zählt wie bei einem String vom Ende: `shopping[-1]` ist das letzte Element, `'tea'`, und `shopping[-2]` das
  davor.
- `shopping[1:3]` ist wie bei einem String ein Slice: ein Stück der Liste von Index 1 bis **ausschließlich**
  Index 3. Es erzeugt eine **neue Liste** mit den Elementen `'eggs'` und `'bread'`. Das zweite
  Listenobjekt erscheint neben dem ersten, und `middle` zeigt darauf. Die ursprüngliche Liste bleibt
  unverändert.
- `len(shopping)` zählt die Elemente: `count` ist `4`. Die eingebaute Funktion <DocLink doc="len" />
  funktioniert für jede Liste, und die leere Liste hat die Länge 0.

## Alles in einem Programm

<PythonPanel code={examples.shopping} />

Die Ausgabe, Zeile für Zeile:

- `4`: die Länge. `milk tea`: das erste und das letzte Element. `print` schreibt die Elemente der
  beiden Ausdrücke mit einem Leerzeichen dazwischen.
- `['eggs', 'bread']`: der Slice `[1:3]`. `['milk', 'bread']`: Ein Slice darf eine dritte Zahl haben,
  die **Schrittweite**, `[start:stop:step]`. `[::2]` lässt Start und Stop weg (die ganze Liste) und
  nimmt jedes zweite Element, ab Index 0.
- `True` und `True`: `in` fragt, ob ein Wert ein Element der Liste ist, `not in` fragt das
  Gegenteil. Beide ergeben `True` oder `False`, siehe <DocLink doc="reference:membership" />.
- `['milk', 'eggs', 'bread', 'tea', 'jam']`: `+` fügt zwei Listen zu einer **neuen** Liste zusammen.
  `['ho', 'ho', 'ho']`: `*` mit einer ganzen Zahl wiederholt eine Liste.
- Die `for`-Schleife nimmt die Elemente nacheinander, so wie sie die Zahlen von `range()` nahm. Sie
  gibt `Buy milk`, `Buy eggs`, `Buy bread` und `Buy tea` aus.

Indizieren und Slicen beschreiben <DocLink doc="reference:subscriptions" /> und <DocLink doc="reference:slicings" />. Bei Listen funktionieren sie genauso wie bei Strings, wo `"milk"[0]` gleich `'m'` ist. Listen,
Texte und `range()` sind alle <DocLink doc="glossary:sequence" label="Sequenzen" />: Dinge mit
Elementen in einer Reihenfolge.

<Predict code={examples.predict} output={"['b', 'c', 'd']\nd\n"}>

Eine Liste aus fünf Buchstaben. Der Slice und der negative Index folgen den Regeln oben. Was geben
die beiden Zeilen aus?

</Predict>

<TryThis>

- Gib `shopping[1:]`, `shopping[:2]` und `shopping[-2:]` aus. Fehlt der Start, heißt das "von
  Anfang an", fehlt der Stop, heißt es "bis zum Ende".
- Gib `shopping[::-1]` aus. Eine negative Schrittweite läuft rückwärts.
- Ändere die Schleife zu `for item in shopping[1:3]:`. Sie geht nur durch den Slice.

</TryThis>

## Nummerierte Elemente und Listen aus Text

Manchmal brauchst du auch die Position jedes Elements. Die eingebaute Funktion <DocLink doc="enumerate" />
gibt der Schleife **Paare**: eine Zahl und ein Element. Zwei Namen vor `in`, durch ein Komma getrennt,
nehmen jedes Paar auseinander. Kapitel 6 erklärt diese Paare (es sind Tupel).

<PythonPanel code={examples.numbered} />

Sie gibt `1 milk`, `2 eggs`, `3 bread` und `4 tea` aus. Ohne `start=1` beginnt das Zählen bei 0, dann
sind die Zahlen die Indizes. Menschen zählen ab 1, deshalb will eine nummerierte Liste meist `start=1`.

Text kommt oft als eine Zeile an, und mit einer Liste lässt sich leichter arbeiten. Die
String-Methode <DocLink doc="str.split" /> zerschneidet einen Text in eine Liste von Wörtern; <DocLink doc="str.join" />
macht das Gegenteil und klebt die Elemente einer Liste zu einem Text zusammen.

<PythonPanel code={examples.words} />

Die Ausgabe, Zeile für Zeile:

- `['milk', 'eggs', 'bread', 'tea']`: `split()` ohne etwas in den Klammern schneidet an Leerzeichen,
  und mehrere Leerzeichen hintereinander zählen wie eines.
- `4`: Das Ergebnis ist eine gewöhnliche Liste, also funktionieren `len()` und alles andere von oben.
- `milk, eggs, bread, tea`: `join` wird **auf dem Kleber** aufgerufen, hier `", "`, und die Liste
  kommt in die Klammern. Der Kleber kommt nur zwischen die Elemente, nicht hinter das letzte.
- `['milk', 'eggs', '', 'tea']`: Mit einem Text in den Klammern schneidet `split(",")` an jedem Komma.
  Zwei Kommas hintereinander lassen einen leeren Text dazwischen.

<TryThis>

- Entferne `start=1` aus der Schleife und führ sie aus. Die Zahlen gehen jetzt von 0 bis 3.
- Kleb die Wörter mit `" - ".join(words)` zusammen, dann mit `"".join(words)`.

</TryThis>

## Typische Fehler

- **Ein Index, den es nicht gibt.** Der letzte Index einer Liste mit vier Elementen ist 3, nicht 4.
  Führe das Panel unten aus: Es bricht ab mit `IndexError: list index out of range`. Der letzte
  Index ist immer `len(shopping) - 1`, und `shopping[-1]` erreicht ihn ohne Zählen. Der Fehler ist
  beschrieben in <DocLink doc="IndexError" />.
- **Den Stop mitzählen.** `shopping[1:3]` hat zwei Elemente, nicht drei: Der Stop ist ausgeschlossen,
  und die Zahl der Elemente ist `stop - start`. Ein Slice schlägt nie fehl, wenn er zu weit reicht:
  `shopping[1:99]` endet einfach mit der Liste, `['eggs', 'bread', 'tea']`.
- **Eine Liste und einen einzelnen Wert verbinden.** `shopping + "jam"` bricht ab mit
  `TypeError: can only concatenate list (not "str") to list`. Pack den Wert in eine eigene Liste:
  `shopping + ["jam"]`.
- **`join` auf der Liste oder mit Zahlen.** `words.join(", ")` bricht mit
  `AttributeError: 'list' object has no attribute 'join'` ab: Die Methode gehört zum Kleber-Text. Und
  `", ".join([1, 2, 3])` bricht mit `TypeError: sequence item 0: expected str instance, int found` ab:
  `join` klebt nur Texte.

<PythonPanel code={examples.outOfRange} />

**Merke:** Eine Liste hält Werte in einer Reihenfolge, geschrieben `[a, b, c]`. Indizes beginnen bei
0, negative zählen vom Ende, und ein falscher Index ist ein `IndexError`. `[start:stop:step]` erzeugt
eine neue Liste und schließt den Stop aus. `len()` zählt, `in` prüft, `+` und `*` bauen neue Listen,
und `for` besucht die Elemente, mit `enumerate()` auch nummeriert. `text.split()` macht eine Liste von
Wörtern, und `", ".join(words)` klebt Texte wieder zusammen.
