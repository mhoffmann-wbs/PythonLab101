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

Du hast schon mit einem Dictionary gezählt: `counts[x] = counts.get(x, 0) + 1`. Zählen, Gruppieren
und das Bündeln weniger Werte zu einem Datensatz kommen so oft vor, dass Python fertige Versionen
davon mitbringt. Sie stehen im Modul <DocLink doc="lib:collections" />, und du holst jede mit
`from collections import ...`, wie im letzten Modul. Dieses Modul zeigt drei davon: `Counter`,
`defaultdict` und `namedtuple`.

## Zählen: Counter

Ein **`Counter`** ist ein Dictionary, das zählt. Du gibst ihm eine Liste (oder irgendeine Sammlung
von Dingen), und er gibt ein Dictionary zurück, in dem jedes Ding ein Schlüssel ist und die Anzahl
seines Vorkommens der Wert. Siehe <DocLink doc="collections.Counter" />.

<PythonPanel code={examples.count} />

Die selbst geschriebene Schleife und `Counter(words)` enthalten dieselben Zählungen. Die Schleife
gibt ein gewöhnliches Dictionary aus, in der Reihenfolge, in der die Wörter zuerst auftauchten:
`{'the': 3, 'cat': 1, 'and': 2, 'dog': 1, 'bird': 1}`. Ein `Counter` gibt seinen Namen um das
Dictionary herum aus und stellt die **größte Zahl zuerst**:
`Counter({'the': 3, 'and': 2, 'cat': 1, 'dog': 1, 'bird': 1})`.

- `tally.most_common(2)` ist eine **Methode**, die die zwei größten Zählungen als Liste von
  `(Schlüssel, Anzahl)`-Paaren gibt: `[('the', 3), ('and', 2)]`. Ohne Zahl gibt sie alle.
- `tally["fish"]` ist `0` für ein Wort, das nie gezählt wurde. Ein gewöhnliches Dictionary würde
  hier mit einem `KeyError` abbrechen. Das Nachschlagen fügt nichts hinzu: Das letzte `print` zeigt
  weiterhin dieselben fünf Einträge.

Ein `Counter` ist ein Dictionary, also funktioniert alles aus den Dictionary-Modulen damit:
`tally["the"]`, `len(tally)`, `for word in tally:`, `"cat" in tally`.

## Schritt für Schritt: die Schleife und der Counter

Drücke → oder **Abspielen**. Beide Arten zu zählen laufen nacheinander über dieselben drei Wörter.

<StepPlayer spec={specs.words} trace={traces.traces.words} />

Achte auf diese Schritte:

- `from collections import Counter` lässt den Namen `Counter` auf einen fertigen Typ zeigen. Die
  Speicher-Ansicht zeichnet ihn als `class Counter(dict)`: Ein `Counter` ist eine Art Dictionary.
- Die Schleife beginnt mit einem leeren Dictionary `counts`. Seine Einträge erscheinen nacheinander:
  `'tea': 1`, dann `'cake': 1`, und das zweite `'tea'` erhöht den Zähler auf `'tea': 2`. Das erste
  `print` zeigt `{'tea': 2, 'cake': 1}`.
- `tally = Counter(words)` erzeugt ein **zweites** Objekt mit der Überschrift `Counter`, gezeichnet
  wie ein Dictionary, mit denselben zwei Einträgen. Es wurde in einem Aufruf gefüllt, ohne eigene
  Schleife. Es wird als `Counter({'tea': 2, 'cake': 1})` ausgegeben.
- `tally["milk"]` ist `0`, und das Objekt hat danach immer noch zwei Einträge.

## Counter in weiteren Situationen

<PythonPanel code={examples.more} />

- Ein Text ist eine Sammlung von Buchstaben, also zählt `Counter("banana")` Buchstaben:
  `Counter({'a': 3, 'n': 2, 'b': 1})`.
- Bei **Gleichstand** behält `most_common()` die Reihenfolge, in der die Schlüssel zuerst
  auftauchten. In `["a", "b", "b", "a", "c"]` kommen `"a"` und `"b"` je zweimal vor, und `"a"`
  war zuerst da, also ist das Ergebnis `[('a', 2), ('b', 2), ('c', 1)]`. Beginnt die Liste mit
  `"b"`, steht stattdessen `('b', 2)` vorn.
- Zwei Counter lassen sich addieren, dabei werden die Zahlen je Schlüssel addiert:
  `Counter({'b': 2, 'a': 1, 'c': 1})`.

<Predict code={examples.predict} output={"[('red', 3)]\n1 0\n"}>

Sechs Stimmen werden gezählt. Was gibt `most_common(1)`, und wie sehen die Zahlen für `"green"` und
für `"pink"` (dafür hat niemand gestimmt) aus?

</Predict>

## Gruppieren: defaultdict

Beim Zählen braucht ein neuer Schlüssel den Startwert `0`. Beim **Gruppieren** braucht er eine leere
Liste. Schreibst du `groups[letter].append(name)` mit einem gewöhnlichen Dictionary, bricht es bei
jedem neuen Buchstaben mit einem `KeyError` ab, du müsstest also zuerst
`if letter not in groups` prüfen. Ein **`defaultdict`** nimmt dir diese Prüfung ab. Du gibst ihm
eine Funktion, die den Startwert erzeugt, und er benutzt sie, sobald ein fehlender Schlüssel
nachgeschlagen wird: `defaultdict(list)` beginnt jeden neuen Schlüssel mit einer leeren Liste
(`list()` erzeugt eine leere). Siehe <DocLink doc="collections.defaultdict" />.

<PythonPanel code={examples.group} />

Die Namen werden nach ihrem Anfangsbuchstaben gruppiert, ohne eine einzige `in`-Prüfung. Das erste
`print` zeigt
`defaultdict(<class 'list'>, {'A': ['Ana', 'Alex'], 'B': ['Ben', 'Bea'], 'C': ['Cleo']})`.
Das `<class 'list'>` ist die Funktion, die den Startwert erzeugt. Dann kommt ein Haken: Schon das
**Lesen** von `groups["Z"]` legt den Eintrag an. Es gibt `[]`, und `len(groups)` ist danach `4`, nicht
`3`. Mit `"Z" in groups` fragst du, ohne etwas anzulegen.

## Ein Datensatz mit benannten Feldern: namedtuple

Ein Tupel hält einen Punkt als `(2, 3)`, aber nichts sagt, welche Zahl das `x` und welche das `y`
ist. **`namedtuple`** baut ein Tupel, dessen Plätze Namen haben. Du rufst es einmal mit einem Namen
und der Liste der Feldnamen auf und bekommst eine neue Art von Wert, aus der du Datensätze erzeugst. Siehe <DocLink doc="collections.namedtuple" />.

<PythonPanel code={examples.record} />

`Point = namedtuple("Point", ["x", "y"])` gibt dir `Point`, und `Point(2, 3)` erzeugt einen
Datensatz. Er wird mit seinen Feldnamen ausgegeben, `Point(x=2, y=3)`. Ein Feld liest du über den
Namen (`p.x`) oder über die Position (`p[1]`), und Entpacken funktioniert wie bei jedem Tupel. Er
**ist** ein Tupel, deshalb ist `len(p)` gleich `2` und `3 in p` ist `True`, und wie jedes Tupel lässt
er sich nicht ändern: `p.x = 5`
bricht mit `AttributeError: can't set attribute` ab.

<TryThis>

- Ändere im ersten Panel `most_common(2)` in `most_common(1)` und
  führe es erneut aus. Die Liste enthält nur noch das Paar `('the', 3)`.
- Füge im letzten Panel `p.x = 5` als letzte Zeile hinzu und führe es aus. Es bricht mit
  `AttributeError: can't set attribute` ab, siehe <DocLink doc="AttributeError" />.
- Füge im Gruppen-Panel `"Zoe"` am Ende von `names` hinzu und führe es aus. Der neue Schlüssel `'Z'`
  erscheint am Ende der Ausgabe, mit `['Zoe']`.

</TryThis>

## Typische Fehler

- **Den Import vergessen.** `Counter` vor `from collections import Counter` zu benutzen bricht mit
  `NameError: name 'Counter' is not defined` ab.
- **Die Liste selbst aufrufen.** `defaultdict(list())` bricht mit
  `TypeError: first argument must be callable or None` ab: Übergib `list`, nicht `list()`. Das
  `defaultdict` ruft sie selbst auf, einmal pro neuem Schlüssel.
- **Einen Schlüssel eines `defaultdict` lesen, um ihn zu prüfen.** Lesen legt den Eintrag an.
  Benutze `in`.
- **Erwarten, dass `Counter` bei einem fehlenden Schlüssel abbricht.** Er gibt `0`, und das
  versteckt einen falsch geschriebenen Schlüssel.
- **Ein Feld eines namedtuple ändern.** Erzeuge stattdessen einen neuen Datensatz:
  `p = Point(5, p.y)`.
- **Zu wenige Werte oder ein Feld, das es nicht gibt.** `Point(1)` bricht mit
  `TypeError: Point.__new__() missing 1 required positional argument: 'y'` ab, und `p.z` mit
  `AttributeError: 'Point' object has no attribute 'z'`.

**Merke:** `Counter(things)` zählt in einem Aufruf (`most_common(n)`, ein fehlender Schlüssel ist
`0`), `defaultdict(list)` legt für jeden neuen Schlüssel eine leere Liste an, sodass das Gruppieren
ohne `in`-Prüfung auskommt, und `namedtuple` baut ein Tupel, dessen Plätze Namen haben. Alle drei
kommen aus dem Modul `collections`.
