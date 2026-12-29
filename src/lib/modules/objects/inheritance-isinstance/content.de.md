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

Ein Quadrat ist eine Art Figur. Alles, was für Figuren gilt, gilt auch für Quadrate, und ein Quadrat
bringt eigene Einzelheiten mit: eine Seitenlänge und eine eigene Art, die Fläche zu berechnen. Die
Idee kennst du schon: Ein `KeyError` ist eine Art `LookupError`, deshalb fängt `except LookupError`
ihn. Klassen funktionieren genauso. Eine Klasse kann als **Art** einer anderen Klasse deklariert
werden und bekommt dann alles, was die andere Klasse hat. Das heißt **Vererbung**. Die Klasse, von
der geerbt wird, ist die **Basisklasse** (oder Elternklasse), die erbende Klasse ist die
**Unterklasse**. Das Tutorial behandelt es unter <DocLink doc="tutorial:inheritance" />.

## Eine Unterklasse im Speicher

Der Name der Basisklasse steht in Klammern: `class Square(Shape):`. Ein `Square`-Objekt bekommt nun
jede Methode von `Shape`, darf weitere definieren und darf eine Methode **überschreiben**, indem es
sie unter demselben Namen noch einmal definiert. Im Programm unten hat `Shape` die Methoden
`__init__()`, `area()` und `describe()`; `Square` überschreibt `__init__()` und `area()` und erbt
`describe()`. Drücke → oder **Abspielen**.

<StepPlayer spec={specs.square} trace={traces.traces.square} />

Achte auf diese Schritte:

- Jede `class`-Anweisung ist ein Schritt. Das Klassenobjekt `Square` wird als `class Square(Shape)`
  gezeichnet: Die Kopfzeile nennt die Basisklasse, und der Kasten listet nur die Methoden, die
  `Square` selbst definiert, `__init__` und `area`. `describe` steht nicht im Kasten.
- `Square(3)` erzeugt ein neues Objekt und ruft das `__init__()` von `Square` auf, wobei `self`
  darauf zeigt. Zeile 14, `super().__init__("square")`, ruft das `__init__()` der **Eltern** auf.
  Die Speicheransicht enthält nun zwei Frames, die beide `__init__` heißen: einen für die Version
  von `Square` und einen für die von `Shape`. Beide haben ein `self`, das auf **dasselbe** Objekt
  zeigt, aber der Frame von `Shape` hat zusätzlich `name`, der von `Square` hat `side`.
- Das `__init__()` von `Shape` setzt `self.name` auf `'square'` und kehrt zurück. Zurück im
  `__init__()` von `Square` wird `self.side` auf `3` gesetzt. Danach trägt das eine Objekt beide
  Attribute, `name` und `side`.
- `sq.describe()` wird an drei Stellen in dieser Reihenfolge gesucht: im Objekt selbst, dann in
  seiner Klasse `Square`, dann in der Basisklasse `Shape`. `Square` hat kein `describe`, `Shape`
  hat eins, also läuft dieses. Es liest `self.name`, das das `__init__()` der Eltern gesetzt hat.
  Es gibt `'a square'` zurück.
- `sq.area()` wird zuerst in `Square` gefunden, also läuft die Version von `Square` und gibt `9`
  zurück. Das `area()` von `Shape`, das `0` zurückgäbe, wird vom Überschreiben verdeckt und läuft nie.
- Am Ende der Suche steht <DocLink doc="object" />, die Klasse, von der jede Klasse erbt. Eine
  Klasse ohne Basisklasse erbt von `object`, deshalb hat selbst eine winzige Klasse schon Methoden,
  die du nie geschrieben hast.

Eine Klasse kann auch mehr als eine Basisklasse haben, aber das brauchst du selten.

## Wozu `super().__init__()` da ist

Die Funktion <DocLink doc="super" /> gibt Zugriff auf die Version einer Methode in der Elternklasse. In
`__init__()` sorgt es dafür, dass auch die Attribute der Eltern gesetzt werden. Ohne diesen Aufruf
läuft das `__init__()` der Eltern nie, und seine Attribute entstehen nie:

<PythonPanel code={examples.noSuper} />

`print(sq.side)` gibt `3` aus, dann scheitert `sq.describe()` mit
`AttributeError: 'Square' object has no attribute 'name'`: Das geerbte `describe()` funktioniert,
aber das Attribut, das es braucht, wurde nie angelegt (siehe <DocLink doc="AttributeError" />).

## Ist dieses Objekt eine Art dieser Klasse?

Die Funktion <DocLink doc="isinstance" /> fragt, ob ein Objekt eine Instanz einer Klasse **oder einer ihrer
Unterklassen** ist. <DocLink doc="issubclass" /> fragt dasselbe für zwei Klassen. `type(sq) is Shape`
vergleicht dagegen nur die genaue Klasse.

<PythonPanel code={examples.kinds} />

Die Ausgabe ist `True`, `True`, `False`, `True`, `True`. Ein `Square`-Objekt ist ein `Square`, ein
`Shape` und ein `object`, aber sein genauer Typ ist nicht `Shape`. Das ist dieselbe Idee, durch die
`except LookupError` einen `KeyError` fängt: Eine Art einer Klasse zählt als diese Klasse.

<PythonPanel code={examples.family} />

Die Ausgabe ist `JSONDecodeError`, dann `True`. Der Fehlertyp des Moduls `json` ist eine
Unterklasse von `ValueError`, also fängt `except ValueError` ihn (siehe <DocLink doc="json.JSONDecodeError" />).

<Predict code={examples.predict} output={'I say woof\nI say ...\n'}>

`speak()` steht nur in `Animal` und ruft `self.sound()` auf. `Dog` überschreibt `sound()`. Was
zeigen die beiden `print`-Zeilen?

</Predict>

Begründung: `Dog().speak()` findet `speak` in `Animal`, aber darin ist `self` ein `Dog`, also wird
`self.sound()` zuerst von `Dog` aus gesucht und findet das überschreibende. Bei einem einfachen
`Animal` findet es das eigene `sound()` von `Animal`.

<TryThis>

- Klicke im Step-through auf **Code bearbeiten** und lösche die Zeile `super().__init__("square")`.
  Der Lauf bricht nun in `describe()` ab mit `AttributeError: 'Square' object has no attribute 'name'`.
- Lösche im Step-through die ganze Methode `area()` von `Square`. Die letzte Zeile gibt nun `0`
  aus: Stattdessen wird die Version von `Shape` gefunden.
- Füge im ersten `isinstance`-Panel `print(isinstance(sq, int))` hinzu. Es gibt `False` aus.

</TryThis>

## Häufige Fehler

- **`super().__init__()` vergessen.** Die Attribute der Eltern fehlen, und der Fehler zeigt sich
  erst später, wenn eine Methode eines davon liest: `AttributeError`.
- **Ein Tippfehler beim Überschreiben.** `def aera(self):` überschreibt `area()` nicht. Es fügt eine
  neue, unbenutzte Methode hinzu, und `area()` führt weiter die Version der Eltern aus. Python warnt
  nicht.
- **`type(x) is Shape` für „ist das eine Figur?“.** Für ein `Square` ist das `False`. Nimm
  `isinstance(x, Shape)`.
- **Vererbung, wo es keine „Art von“-Beziehung gibt.** Ein `Car` ist keine Art `Engine`, es hat eine.
  Lege das Objekt stattdessen in ein Attribut (`self.engine = Engine()`).

**Merke:** `class Square(Shape):` macht eine Unterklasse, die jede Methode von `Shape` erbt. Definiere
eine Methode noch einmal, um sie zu überschreiben, und rufe `super().__init__(...)` auf, damit die
Eltern ihre Attribute einrichten. Python sucht eine Methode im Objekt, dann in seiner Klasse, dann in
den Basisklassen, am Ende bei `object`. `isinstance(sq, Shape)` ist für ein Objekt der Unterklasse
`True`, `type(sq) is Shape` nicht.
