<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Du weißt jetzt, was ein Objekt ist, wie eine Klasse eines baut und wie du seine Methoden aufrufst.
In diesem Modul geht es um die Fähigkeit, die du bei jedem Objekt brauchst, das jemand anderes
geschrieben hat: es zu **lesen**. Was gibt es aus? Wie benutzt du es? Und wie findest du heraus, was
es kann, wenn es dir niemand erklärt hat? Viele Bibliotheken, für Daten und für maschinelles Lernen,
werden genau so benutzt.

## Wie ein Objekt ausgegeben wird

Du hast schon Objekte aus der Standardbibliothek ausgegeben. Jedes zeigt einen hilfreichen Text. Eine
Instanz einer Klasse, die du selbst schreibst, tut das nicht, solange du es nicht verlangst.

<PythonPanel code={examples.show} />

Die ersten vier Zeilen sind lesbar: `Counter({'a': 2, 'b': 1})`, das Datum `2026-03-14`, die
Zeitspanne `2 days, 0:00:00` und der Pfad `data/notes.txt`. Die letzte Zeile ist eine gewöhnliche
Instanz der leeren Klasse `Box`, und Python kennt nur den Klassennamen und den Ort des Objekts im
Speicher: `<__main__.Box object at 0x…>`. `__main__` ist der Name deines eigenen Programms, und die
Zahl nach `0x` ist eine Speicheradresse, die **sich von Lauf zu Lauf unterscheidet**. Verlass dich
also nie darauf.

Python fragt ein Objekt auf zwei Wegen nach Text, jeweils über eine **spezielle Methode**, deren
Name mit zwei Unterstrichen beginnt und endet (siehe <DocLink doc="reference:special-methods" />):

- `__repr__` gibt den **eindeutigen** Text für Programmierer. Ihn benutzen <DocLink doc="repr" />,
  der interaktive Prompt und jedes Objekt **innerhalb** einer Liste, eines Dictionarys oder eines
  anderen Behälters. Idealerweise sieht er aus wie der Code, der das Objekt baut: `Point(x=1, y=2)`.
  Siehe <DocLink doc="object.__repr__" />.
- `__str__` gibt den **freundlichen** Text, den <DocLink doc="print" /> und <DocLink doc="str" />
  benutzen. Siehe <DocLink doc="object.__str__" />.

Du schreibst beide als Methoden der Klasse, und beide müssen einen String **zurückgeben**.

<PythonPanel code={examples.repr} />

Die Klasse hat nur `__repr__`, und `print` benutzt sie auch: Python greift auf `__repr__` zurück,
wenn es kein `__str__` gibt. Eine Liste zeigt ihre Objekte mit `__repr__`, also `[Point(x=1, y=2)]`.
In einem f-String verlangt `{p!r}` das `repr` des Werts statt seines `str`.

<PythonPanel code={examples.str} />

Mit beiden Methoden zeigt `print(t)` das freundliche `21 degrees`, während `repr(t)` und die Liste
`Temperature(21)` zeigen. Bibliotheksklassen machen es genauso: `print(date(2026, 3, 14))` zeigt
`2026-03-14`, aber das `repr` dieses Datums und eine Liste mit ihm zeigen
`datetime.date(2026, 3, 14)`, und das `repr` eines Pfads ist `PosixPath('data/notes.txt')` (unter
Windows `WindowsPath(...)`).

<Predict code={examples.predict} output={"Pair(1, 'x')\n[Pair(1, 'x'), Pair(1, 'x')]\n"}>

`Pair` hat nur ein `__repr__`, das für beide Werte `!r` benutzt. Was zeigen die beiden
`print`-Aufrufe? Achte genau auf die Anführungszeichen um `x`.

</Predict>

## Das Bibliotheksmuster: erzeugen, ändern, lesen

Objekte aus Bibliotheken werden meist in vier Schritten benutzt: das Objekt **erzeugen**, es mit
Argumenten **einrichten**, **Methoden aufrufen, die seinen Zustand ändern**, und dann die
**Ergebnisse lesen**. Viele Data-Science-Bibliotheken benutzen dieselben Methodennamen: `fit(data)`
lässt ein Objekt etwas aus den Daten lernen, und `predict(...)` benutzt, was es gelernt hat. Eine
winzige Klasse im selben Stil macht das Muster sichtbar.

<PythonPanel code={examples.model} />

- `MeanModel()` erzeugt das Objekt. Es hat noch kein `mean_`: Die Klasse hat kein `__init__`, also
  wird nichts gespeichert, bis `fit` läuft.
- `model.fit(data)` **ändert das Objekt**: Es speichert den Mittelwert in `self.mean_`. Der Name
  endet nach Bibliotheks-Konvention mit einem Unterstrich: ein Wert, der von `fit` **aus den Daten
  gelernt** wurde und nicht von dir vorgegeben ist.
- `model.predict(2)` liest diesen Zustand und gibt eine neue Liste zurück. `[self.mean_] * n`
  wiederholt den Mittelwert `n`-mal.
- `fit` endet mit `return self`, also ist `model.fit(data) is model` gleich `True`: Der Aufruf gibt
  dasselbe Objekt zurück. Das erlaubt **Verketten**: `MeanModel().fit(data).predict(2)` erzeugt,
  trainiert und sagt in einer Zeile vorher, denn `.predict` wird auf dem aufgerufen, was `fit`
  zurückgegeben hat.

## Ein unbekanntes Objekt erkunden

Wenn du ein Objekt nicht kennst, frag es:

<PythonPanel code={examples.explore} />

- `type(model)` zeigt seine Klasse: `<class '__main__.MeanModel'>`. Siehe <DocLink doc="type" />.
- `dir(model)` listet alle Attributnamen auf, auch viele, die mit `_` beginnen. Die
  List Comprehension behält die ohne Unterstrich, die für dich gedachten:
  `['fit', 'mean_', 'predict']`. Siehe <DocLink doc="dir" />.
- `vars(model)` zeigt die im Objekt gespeicherten Daten, hier `{'mean_': 4.0}`. Es listet Daten,
  keine Methoden. Siehe <DocLink doc="vars" />.
- `hasattr(model, "median_")` fragt, ob ein Attribut existiert (`True` oder `False`), und
  `getattr(model, "median_", "unknown")` liest es mit einem Standardwert, statt mit einem Fehler
  abzubrechen. Siehe <DocLink doc="hasattr" /> und <DocLink doc="getattr" />.
- `help(model)` gibt die Dokumentation des Objekts aus, und die Ausgabe ist lang, probiere es also
  in der Sandbox. Siehe <DocLink doc="help" />. Bei Bibliotheksobjekten ist die Dokumentation im Web
  der beste Ort, um zu lesen, was jede Methode erwartet und zurückgibt.

<TryThis>

- Lösche im `str`-Panel die ganze Methode `__str__` und führe es erneut aus. `print(t)` zeigt jetzt
  `Temperature(21)`.
- Ändere im Erkunden-Panel die Modellzeile in `model = MeanModel()` (ohne `.fit(...)`) und führe es
  aus. `mean_` fehlt in der `dir`-Liste, `vars` ist leer (`{}`), und beide `hasattr`-Aufrufe geben
  `False`: `fit` legt das Attribut an.
- Gib im Erkunden-Panel `model.predict` ohne Klammern aus und sieh dir die Ausgabe an.

</TryThis>

## Typische Fehler

- **Ein `__repr__`, das ausgibt statt zurückzugeben.** Eine Methode mit `print("P")` und ohne
  `return` gibt `None` zurück, und `print([P()])` bricht mit
  `TypeError: __repr__ returned non-string (type NoneType)` ab, siehe <DocLink doc="TypeError" />.
  Benutze `return f"..."`.
- **Vergessen, dass `fit` das Objekt geändert hat.** Rufst du `m.fit([1, 1])` und später
  `m.fit([10, 10])` auf demselben Objekt auf, ersetzt das, was es gelernt hat: `m.mean_` ist danach
  `10.0`. Erzeuge für neue Daten ein neues Objekt.
- **`mean_` vor `fit` lesen.** `MeanModel().mean_` bricht mit
  `AttributeError: 'MeanModel' object has no attribute 'mean_'` ab, siehe <DocLink doc="AttributeError" />. Das Attribut existiert erst, nachdem `fit` gelaufen ist.
- **Eine Methode und ihr Ergebnis verwechseln.** `model.predict` ohne Klammern ist die Methode
  selbst und wird als `<bound method MeanModel.predict of <__main__.MeanModel object at 0x…>>`
  ausgegeben. Das Ergebnis braucht den Aufruf: `model.predict(1)`.

**Merke:** `print` benutzt `__str__` und greift auf `__repr__` zurück, das Behälter und der Prompt
benutzen; schreibe `__repr__` so, dass es aussieht wie der Code, der das Objekt baut.
Bibliotheksobjekte werden erzeugt, durch Methoden wie `fit` geändert (die oft `self` zurückgeben,
sodass sich Aufrufe verketten lassen) und dann gelesen; ein unbekanntes erkundest du mit `type`,
`dir`, `vars`, `hasattr`, `getattr`, `help` und der Dokumentation.
