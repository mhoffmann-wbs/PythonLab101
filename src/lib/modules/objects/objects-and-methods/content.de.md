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

Du hast schon eine Weile mit einem Punkt aufgerufen: `text.upper()`, `numbers.append(4)`, `day.year`.
Dieses Modul erklärt, was der Punkt bedeutet. Jeder Wert in Python ist ein **Objekt**: ein Stück Daten im
Speicher, das einen **Typ** hat (`str`, `list`, `int` …) und **Attribute** tragen kann. Das sind Namen, die zum
Objekt gehören und die du mit einem Punkt erreichst (siehe <DocLink doc="glossary:object" /> und <DocLink doc="glossary:attribute" />). Ein Attribut kann einfache Daten enthalten oder eine Funktion. Ein
Funktions-Attribut heißt **Methode** (<DocLink doc="glossary:method" />): `text.upper()` ruft die Methode
`upper` des Strings `text` auf, und das Objekt vor dem Punkt ist das, mit dem die Methode arbeitet.

## Schritt-Ansicht

Drücke → oder **Play**, um einem String und einer Liste durch drei Arten von Methodenaufrufen zu folgen.

<StepPlayer spec={specs.methods} trace={traces.traces.methods} />

Achte auf diese Schritte:

- `word.upper()` baut einen **neuen** String, `'PYTHON'`, und `loud` bekommt ihn. `word` enthält weiter
  `'python'`: Strings sind <DocLink doc="glossary:immutable" />, eine `str`-Methode kann also nur etwas Neues
  zurückgeben. Das erste `print` zeigt `python PYTHON`.
- `numbers.append(0)` und `numbers.sort()` ändern **dieselbe Liste** direkt: Das Listenobjekt in der
  Speicheransicht bleibt dasselbe, nur seine Elemente ändern sich, und es kommt kein neuer Name hinzu. Diese Methoden haben
  nichts zurückzugeben, daher liefert `numbers.sort()` <DocLink doc="None" />, und `result` ist `None`. Am Ende
  ist `numbers` gleich `[0, 1, 2, 3]`.
- `shout = word.upper` hat keine Klammern, also wird nichts aufgerufen. Der Name `shout` zeigt auf die
  Methode selbst. Python nennt das eine **gebundene Methode** (bound method): Sie merkt sich den String
  `'python'`, zu dem sie gehört. Die Speicheransicht zeichnet sie als Objekt `method upper`: `self` ist `'python'`,
  und `function` ist `str.upper`, die Funktion der Klasse `str`, die laufen wird.
- `shout()` ruft sie später auf, und `text` ist `'PYTHON'`. Die letzte Zeile gibt `PYTHON [0, 1, 2, 3] None` aus.

## Ein Objekt fragen, was es ist und kann

`type(x)` nennt dir den Typ eines Objekts (<DocLink doc="type" />), `isinstance(x, str)` fragt, ob es ein
`str` ist (<DocLink doc="isinstance" />), und `dir(x)` listet die Namen seiner Attribute auf
(<DocLink doc="dir" />). Mit `in` suchst du nach einem davon.

<PythonPanel code={examples.inspect} />

Es gibt `<class 'str'>`, `True`, `True` (ein String hat ein Attribut `upper`) und `False` (er hat kein
`append`) aus.

## Daten-Attribute

Nicht jedes Attribut ist eine Methode. Manche enthalten einfache Daten, und dann schreibst du **keine Klammern**.
Eine komplexe Zahl hat `.real` und `.imag`, und ein `date` aus dem Modul `datetime` (siehe <DocLink doc="datetime.date" />) hat `.year`, `.month` und `.day`. `.weekday()` am selben Datum ist eine
Methode, hat also Klammern.

<PythonPanel code={examples.attributes} />

Es gibt `3.0 4.0` aus, dann `2026 12 28`, dann `0` (Montag ist 0).

Faustregel: Klammern heißen „führe diese Funktion jetzt aus“. Ohne sie bekommst du das Attribut selbst.
Der Typ eines Objekts bestimmt, welche Attribute es hat. Im nächsten Modul definierst du eigene Typen, mit
Attributen und Methoden nach deiner Wahl.

<Predict code={examples.predict} output={"None\n['apple', 'fig', 'pear']\nAda\n"}>

Eine Listen-Methode und eine String-Methode. Was geben die drei Zeilen aus? Überlege, welche der beiden ihr
Objekt ändert und was jeder Aufruf zurückgibt.

</Predict>

<TryThis>

- Klicke in der Schritt-Ansicht auf **Code bearbeiten** und ersetze `numbers.sort()` durch `sorted(numbers)`.
  `sorted` ist eine Funktion, die eine neue Liste zurückgibt: `result` zeigt jetzt auf eine zweite Liste, und
  `numbers` bleibt `[3, 1, 2, 0]`.
- Frage im ersten Panel `dir(text)` nach anderen Namen, zum Beispiel `"lower"`, `"split"`, `"sort"`.
- Setze in der Schritt-Ansicht `print(shout)` ans Ende. Es zeigt einen Text wie `<built-in method upper of str object at 0x…>`.

</TryThis>

## Häufige Fehler

- **Die Klammern vergessen.** `word.upper` ist kein Fehler, aber auch nicht `'PYTHON'`: Es ist die gebundene
  Methode, und `print(word.upper)` zeigt `<built-in method upper of str object at 0x…>` (die Zahl nach `0x`
  ist bei jedem Lauf anders).
- **Das Ergebnis einer Methode nutzen, die direkt ändert.** `numbers = numbers.sort()` sortiert die Liste und
  bindet dann `numbers` an `None`. Das nächste `numbers.append(5)` scheitert mit
  `AttributeError: 'NoneType' object has no attribute 'append'`. Rufe `numbers.sort()` in einer eigenen Zeile auf.
- **Das Ergebnis einer str-Methode wegwerfen.** `name.upper()` allein in einer Zeile bewirkt nichts Sichtbares:
  `name` bleibt unverändert. Schreibe `name = name.upper()`, wenn du den neuen String unter dem alten Namen willst.
- **Eine Methode, die der Typ nicht hat.** `[1, 2].upper()` scheitert mit
  `AttributeError: 'list' object has no attribute 'upper'`. Die Meldung nennt den Typ des Objekts und das
  fehlende Attribut; `dir(obj)` zeigt, was es gibt.

**Merke:** Jeder Wert ist ein Objekt mit Typ und Attributen. Eine Methode ist ein Funktions-Attribut, aufgerufen
als `obj.method(...)`. `str`-Methoden liefern neue Strings, weil Strings sich nicht ändern; `list`-Methoden wie
`append` und `sort` ändern die Liste und geben `None` zurück. Ohne Klammern wird eine Methode nur nachgeschlagen,
als gebundene Methode, die sich ihr Objekt merkt. `type`, `isinstance` und `dir` verraten, was ein Objekt ist
und kann.
