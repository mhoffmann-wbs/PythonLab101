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

Bisher hat ein Programm jede Zeile ausgeführt, von oben nach unten. Um auf eine Situation zu
reagieren, muss es zuerst eine Frage stellen: Ist der Besucher groß genug? Stimmt das Passwort? Die
Antwort auf so eine Frage ist in Python genau einer von zwei Werten, `True` oder `False`. Das sind die
**booleschen** Werte (Typ `bool`, benannt nach dem Mathematiker George Boole). Achte auf den
Großbuchstaben: `True` ist ein Wert, `true` ist nur ein unbekannter Name.

Ein **Vergleich** ist ein Ausdruck, der eine Ja/Nein-Frage über zwei Werte stellt und einen
booleschen Wert ergibt. Python kennt sechs **Vergleichsoperatoren**:

- `==` gleich, `!=` ungleich,
- `<` kleiner als, `<=` kleiner oder gleich,
- `>` größer als, `>=` größer oder gleich.

<PythonPanel code={examples.ride} />

Die Ausgabe ist `True`, `False`, `True`, `False` und zuletzt `<class 'bool'>`: Die Antwort hat den Typ
`bool`. Die vollständige Liste steht in der Python-Referenz: <DocLink doc="reference:comparisons" />.

## Ein Vergleich ist ein Wert

Wie `3 * 2` wird ein Vergleich zuerst ausgerechnet, und mit dem Ergebnis kannst du dann etwas tun,
zum Beispiel einen Namen darauf zeigen lassen. In der Schritt-Ansicht rechnet `ok = height >= minimum`
den Vergleich `150 >= 140` aus, und `ok` zeigt auf `True`. Drück → oder **Abspielen**.

<StepPlayer spec={specs.ok} trace={traces.traces.ok} />

`True` und `False` stehen, wie kleine Werte üblich, direkt neben dem Namen. Der Vergleich selbst ist
nach Zeile 3 verschwunden: `ok` behält die Antwort, nicht die Frage.

## `=` ist nicht `==`

Die beiden sehen ähnlich aus und tun Verschiedenes:

- `height = 150` ist eine **Zuweisung**: `height` soll auf `150` zeigen. Das ändert den Speicher.
- `height == 150` ist ein **Vergleich**: Ist der Wert, auf den `height` zeigt, gleich `150`? Das fragt,
  ergibt `True` oder `False` und ändert nichts.

<Predict code={examples.predict} output={'False\nTrue\nTrue\n'}>

Gleiche Geschwindigkeiten, drei Fragen. Was geben die drei Zeilen aus?

</Predict>

## Text, Grenzwerte und Ketten

<PythonPanel code={examples.more} />

- Strings werden Zeichen für Zeichen verglichen, und **Groß- und Kleinschreibung zählt**:
  `"apple" == "Apple"` ist `False`. Bei `<` und `>` gehen kleingeschriebene Wörter nach dem
  Alphabet: `"apple" < "banana"` ist `True`. Großbuchstaben kommen vor allen Kleinbuchstaben, darum
  ist auch `"Zoo" < "apple"` `True`.
- Ein String ist nie gleich einer Zahl: `"5" == 5` ist `False`, denn `'5'` ist Text und `5` eine Zahl
  (das liefert dir <DocLink doc="input" />, solange du nicht umwandelst).
- Ein **verketteter Vergleich** wie `0 <= x < 10` fragt, ob `x` zwischen den beiden Grenzen liegt, so
  wie du es in der Mathematik schreibst. `0 <= 7 < 10` ist `True`, `0 <= 17 < 10` ist `False`.

<TryThis>

- Ändere im ersten Feld `height` auf `140`. Welche der vier Zeilen ändern sich? Achte auf `>=` und
  `<`: Ein Wert genau auf der Grenze zählt als „gleich“, also ist `>=` `True` und `<` `False`.
- Frag `print(3 == 3.0)`. Python vergleicht die Zahlen, nicht die Typen, und gibt `True` aus.

</TryThis>

## Gleicher Wert oder dasselbe Objekt: `is`

`==` fragt, ob zwei Werte **gleich** sind. Python hat eine zweite Frage, `is`: Zeigen zwei Namen auf
**dasselbe Objekt** im Speicher? Meist stimmen die Antworten überein, aber nicht immer. Drück → oder
**Play**.

<StepPlayer spec={specs.same} trace={traces.traces.same} />

`a` zeigt auf ein Objekt `1000`. `int("1000")` macht während des Programmlaufs aus Text eine Zahl,
also bekommt `b` ein **zweites** Objekt mit demselben Wert. `c = a` erzeugt kein neues Objekt: `c`
zeigt auf das, auf das `a` zeigt. Die erste Zeile gibt `True False` aus: `a` und `b` sind gleich,
aber nicht dasselbe Objekt. Die zweite gibt `True` aus. `is not` fragt das Gegenteil von `is`. Beide
sind in <DocLink doc="reference:is" /> beschrieben.

Ob zwei gleiche Zahlen oder Texte zufällig ein einziges Objekt sind, entscheidet Python, und das
ändert sich von Fall zu Fall. Frag bei Zahlen und Text also immer mit `==`. `is` hat einen
alltäglichen Einsatz: die Frage nach <DocLink doc="None" label="None" />, dem Wert, der „hier ist
nichts“ bedeutet. Es gibt nur ein einziges `None`-Objekt, und Pythons Stilrichtlinie verlangt, mit
`is` danach zu fragen:

<PythonPanel code={examples.none} />

Es gibt `True` aus, dann `False`.

## Typische Fehler

- **`=` statt `==`.** `height = 140` fragt nichts: Es ändert `height`. Willst du die Antwort, schreib
  `height == 140`.
- **Text und Zahlen mit `<` vergleichen.** `"5" == 5` ist einfach `False`, aber `"5" < 5` bricht mit
  `TypeError: '<' not supported between instances of 'str' and 'int'` ab. Stammt der Text aus
  `input()`, wandle ihn zuerst um: `int("5") < 5`.
- **Dezimalzahlen mit `==` vergleichen.** `0.1 + 0.2 == 0.3` ist `False`, denn `0.1 + 0.2` ist
  `0.30000000000000004` (das Modul über Operatoren erklärt, warum). Runde vorher: `round(x, 2)` rundet
  `x` auf zwei Nachkommastellen, und `round(0.1 + 0.2, 2) == 0.3` ist `True`.
- **`is` für Zahlen oder Text benutzen.** `a is b` kann für zwei gleiche Werte `False` sein, wie in der
  Schritt-für-Schritt-Ansicht. Vergleiche Werte mit `==`, und heb dir `is` für `None` auf.
- **Die Grenze vergessen.** Ob `>` oder `>=` richtig ist, hängt vom Fall ab: „älter als 18“ und
  „18 oder älter“ unterscheiden sich in genau einem Alter.

<PythonPanel code={examples.mixed} />

**Merke:** Ein Vergleich (`==`, `!=`, `<`, `<=`, `>`, `>=`) ergibt `True` oder `False`, einen Wert vom
Typ `bool`. `=` weist zu, `==` fragt. In Strings zählt die Schreibweise, ein String ist nie gleich
einer Zahl, und `0 <= x < 10` verkettet zwei Vergleiche. `is` fragt, ob zwei Namen auf dasselbe
Objekt zeigen: Nimm es für `None` und `==` für alles andere. Runde Dezimalzahlen, bevor du sie mit
`==` vergleichst.
