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

Auf einer Karte mit Raster liegt dein Zuhause in Spalte 1, Zeile 2 und das Café in Spalte 4, Zeile 6. Wie weit ist es in gerader Linie? Du kannst 3 Spalten und 4 Zeilen laufen, aber die gerade Linie
ist kürzer, und um ihre Länge zu finden, brauchst du eine **Quadratwurzel**. Python hat `+ - * /`
und `**` eingebaut, aber nicht jedes Stück Mathematik steckt in der Sprache selbst. Das übrige
liegt im **Modul `math`**, einer fertigen Sammlung von Funktionen und Konstanten, die du mit
`import math` lädst. Es ist in <DocLink doc="lib:math" /> beschrieben.

Nach `import math` schreibst du `math.` und dann den Namen: `math.sqrt(16)` ist die Funktion `sqrt`
(Quadratwurzel), die in `math` liegt, und `math.pi` ist die Zahl π, eine **Konstante** (ein Wert,
der sich nie ändert).

## Die Entfernung zwischen zwei Punkten

Die gerade Linie zwischen zwei Punkten ist die lange Seite eines rechtwinkligen Dreiecks. Die
beiden anderen Seiten sind die Unterschiede in den Spalten (`dx`) und in den Zeilen (`dy`). Die
Länge ist `sqrt(dx² + dy²)`. Hier steht das als kleine Funktion, damit du sie für beliebige zwei
Punkte nutzen kannst:

<StepPlayer spec={specs.distance} trace={traces.traces.distance} />

Drücke → oder **Abspielen** und schau zu:

- `import math` legt einen neuen Namen `math` im globalen Frame an, und er zeigt auf ein
  **Modul-Objekt** im Speicher. Das Modul enthält alle Funktionen und Konstanten.
- `home` und `cafe` sind zwei Tupel. Beim Aufruf `distance(home, cafe)` hat der neue Frame die
  Namen `a` und `b`, und die Pfeile führen zu **denselben** zwei Tupeln. Nichts wird kopiert.
- `dx` ist `4 - 1`, also `3`, und `dy` ist `6 - 2`, also `4`. In der letzten Zeile der Funktion
  sucht `math.sqrt(dx**2 + dy**2)` den Namen `sqrt` in dem Modul, auf das der globale Name `math`
  zeigt. Die Summe ist `9 + 16 = 25`, und ihre Wurzel ist `5.0`.
- Die Funktion gibt `5.0` zurück, der Name `walk` hält es nun, und `print(walk)` schreibt `5.0`.
  Eine Quadratwurzel ergibt immer einen `float`, auch wenn das Ergebnis eine ganze Zahl ist.
- Die letzte Zeile zeigt eine Abkürzung. `math.hypot(3, 4)` (von "Hypotenuse", der langen Seite)
  rechnet dasselbe in einem Schritt und ergibt ebenfalls `5.0`.

## Konstanten, Potenzen und Wurzeln

<PythonPanel code={examples.constants} />

Die erste Zeile ist `3.141592653589793`, so viele Stellen von π, wie ein `float` fassen kann. Die
zweite ist `12.57`: Die Fläche eines Kreises mit Radius 2 ist `π · r²`, und `round(…, 2)` behält
zwei Stellen nach dem Dezimalpunkt.

`math.pow(2, 3)` und `2**3` berechnen beide "2 hoch 3", aber `math.pow` gibt immer einen `float`
(`8.0`), während `**` mit zwei ganzen Zahlen eine ganze Zahl ergibt (`8`). Meistens reicht `**`.
Das gilt auch für Wurzeln: `16**0.5` ist ebenfalls eine Quadratwurzel und ergibt `4.0`, wie
`math.sqrt(16)`. Nimm <DocLink doc="math.sqrt" />, denn es sagt, was du meinst.

## Runden: floor, ceil, int und round

Eine Zahl mit Nachkommastellen kann auf mehrere Arten zur ganzen Zahl werden, und sie
unterscheiden sich:

- `math.floor(x)` rundet **ab**, zur kleineren Zahl hin.
- `math.ceil(x)` rundet **auf**, zur größeren Zahl hin.
- `int(x)` schneidet die Nachkommastellen ab, rundet also zur Null hin (siehe
  die Funktion <DocLink doc="int" />).
- `round(x)` rundet zur **nächsten** ganzen Zahl (siehe <DocLink doc="round" />). Mit einer
  zweiten Zahl behält `round(x, 2)` so viele Stellen nach dem Dezimalpunkt.

<PythonPanel code={examples.rounding} />

Für `2.7` ergeben die vier `2 3 2 3`. Für `-2.7` unterscheiden sie sich überraschend: `floor` geht
nach unten auf `-3`, `ceil` nach oben auf `-2`, `int` zur Null hin auf `-2`, und `round` ergibt
`-3`. Also stimmen `int` und `math.floor` bei positiven Zahlen überein, bei negativen nicht.

Die letzte Zeile ergibt `2 4 2.57`. Warum ist `round(2.5)` gleich `2` und nicht `3`? Liegt eine
Zahl genau in der Mitte, rundet Python zur nächsten **geraden** ganzen Zahl, damit sich Aufrunden
und Abrunden über viele Zahlen ausgleichen. Das heißt **Banker-Rundung**: `round(2.5)` ist `2`,
`round(3.5)` ist `4`.

<Predict code={examples.predict} output={'-2 -1 -2 -1\n'}>

Die Zahl ist `-1.5`. Was ergeben `math.floor`, `math.ceil`, `round` und `int`, in dieser
Reihenfolge?

</Predict>

## Dezimalzahlen vergleichen

<PythonPanel code={examples.floats} />

Die Ausgabe ist `False`, dann `0.30000000000000004`, dann `True`. Ein `float` speichert die meisten
Dezimalzahlen nur näherungsweise, weil er sie binär ablegt. Darum liegt `0.1 + 0.2` ein winziges
Stück neben `0.3`, und `==` verlangt genaue Gleichheit. <DocLink doc="math.isclose" /> stellt die
bessere Frage: "Sind diese beiden Zahlen bis auf einen winzigen Unterschied gleich?" Vergleiche
berechnete Dezimalzahlen mit `math.isclose`, nicht mit `==`.

<TryThis>

- Klicke in der Schritt-Ansicht auf **Code bearbeiten** und ändere `cafe = (4, 6)` in
  `cafe = (1, 2)`. Beide Punkte sind nun gleich, die Entfernung ist `0.0`.
- Ersetze die `return`-Zeile von `distance` durch `return math.hypot(dx, dy)`. Die Ausgabe bleibt
  `5.0`, denn `hypot` rechnet dieselbe Summe.

</TryThis>

## Häufige Fehler

- **`import math` vergessen.** Ohne es stoppt `math.sqrt(16)` mit
  `NameError: name 'math' is not defined. Did you forget to import 'math'?`.
- **`sqrt(16)` ohne `math.` schreiben.** Der Name `sqrt` liegt im Modul, Python kennt ihn also
  nicht: `NameError: name 'sqrt' is not defined`.
- **Die Wurzel einer negativen Zahl verlangen.** `math.sqrt(-1)` stoppt mit
  `ValueError: expected a nonnegative input, got -1.0`. Ein <DocLink doc="ValueError" /> heißt: Der
  Typ stimmt, aber der Wert passt nicht. Eine reelle Zahl hat unterhalb von null keine
  Quadratwurzel.
- **`int` zum Runden benutzen.** `int(2.9)` ist `2`, nicht `3`. Für die nächste ganze Zahl nimm
  `round`.
- **Dezimalzahlen mit `==` vergleichen.** `0.1 + 0.2 == 0.3` ist `False`. Nimm `math.isclose`.

**Merke:** `import math` gibt dir `sqrt`, `pi`, `floor`, `ceil`, `hypot`, `isclose` und vieles mehr,
immer als `math.name` geschrieben. `floor` rundet ab, `ceil` auf, `int` zur Null hin und `round` zur
nächsten Zahl, wobei `.5` zur geraden geht. Vergleiche berechnete Dezimalzahlen mit `math.isclose`,
nie mit `==`.
