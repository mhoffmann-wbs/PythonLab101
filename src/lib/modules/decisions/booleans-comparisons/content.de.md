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

## Typische Fehler

- **`=` statt `==`.** `height = 140` fragt nichts: Es ändert `height`. Willst du die Antwort, schreib
  `height == 140`.
- **Text und Zahlen mit `<` vergleichen.** `"5" == 5` ist einfach `False`, aber `"5" < 5` bricht mit
  `TypeError: '<' not supported between instances of 'str' and 'int'` ab. Stammt der Text aus
  `input()`, wandle ihn zuerst um: `int("5") < 5`.
- **Die Grenze vergessen.** Ob `>` oder `>=` richtig ist, hängt vom Fall ab: „älter als 18“ und
  „18 oder älter“ unterscheiden sich in genau einem Alter.

<PythonPanel code={examples.mixed} />

**Merke:** Ein Vergleich (`==`, `!=`, `<`, `<=`, `>`, `>=`) ergibt `True` oder `False`, einen Wert vom
Typ `bool`. `=` weist zu, `==` fragt. In Strings zählt die Schreibweise, ein String ist nie gleich
einer Zahl, und `0 <= x < 10` verkettet zwei Vergleiche.
