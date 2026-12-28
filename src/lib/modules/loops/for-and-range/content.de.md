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

Eine `while`-Schleife passt, wenn du nicht weißt, wie viele Runden nötig sind. Oft weißt du es aber:
drei Runden, zehn Zeilen, eine Runde für jeden Buchstaben eines Wortes. Dafür hat Python die
**for-Schleife**. Sie nimmt die Elemente von etwas nacheinander und führt den Rumpf für jedes einmal
aus:

`for number in range(1, 4):`

Hier erzeugt `range(1, 4)` die Zahlen `1`, `2`, `3`, und `number` ist die **Schleifenvariable**: In
jeder Runde lässt Python sie auf die nächste Zahl zeigen. Das Zählen schreibst du nicht selbst; es
gibt keine Bedingung zu prüfen und keine Zeile, die den Zähler verändert. Die Python-Referenz
beschreibt die Anweisung hier: <DocLink doc="reference:for" />.

## range()

Die Funktion <DocLink doc="range" /> erzeugt eine Reihe ganzer Zahlen, in drei Formen:

- `range(4)` ergibt `0`, `1`, `2`, `3`: vier Zahlen, gezählt **ab 0**.
- `range(2, 6)` ergibt `2`, `3`, `4`, `5`: von einem **Start** bis zu einem **Stopp**.
- `range(0, 10, 3)` ergibt `0`, `3`, `6`, `9`: mit einer dritten Zahl, der **Schrittweite**. Eine
  negative Schrittweite zählt abwärts: `range(10, 0, -3)` ergibt `10`, `7`, `4`, `1`.

In jeder Form ist der **Stopp ausgeschlossen**: Die Zahlen gehen bis zu ihm, enthalten ihn aber nie.
Darum ergibt `range(n)` genau `n` Zahlen und `range(2, 6)` genau `6 - 2 = 4`. Im Tutorial gibt es
weitere Beispiele: <DocLink doc="tutorial:range" />.

## Schritt für Schritt durch den Speicher

Das Programm unten läuft drei Runden und gibt für jede eine Zeile aus. Drück → und achte auf
`number`.

<StepPlayer spec={specs.laps} trace={traces.traces.laps} />

Achte darauf, was passiert:

- Die `for`-Zeile läuft zu Beginn jeder Runde erneut. Jedes Mal lässt sie `number` auf die nächste
  Zahl zeigen: `1`, dann `2`, dann `3`. Den Namen neu zu binden ist dasselbe Neubinden wie bei einer
  Zuweisung.
- Nach dem Rumpf springt das ▶ zurück zur `for`-Zeile. Die Schleife prüft keine Bedingung; sie fragt
  `range` nach der nächsten Zahl.
- Hat `range` keine Zahl mehr, endet die Schleife, und das ▶ macht mit der ersten Zeile danach
  weiter. `number` wurde nicht gelöscht: Es zeigt noch auf `3`, darum gibt das letzte `print`
  `Finished, last lap was 3` aus.

<Predict code={examples.predict} output={'2\n4\n6\n'}>

`range(2, 8, 2)` beginnt bei 2 und geht in Zweierschritten bis zum Stopp 8. Was gibt das aus?

</Predict>

## Durch einen Text laufen

Eine for-Schleife braucht nicht unbedingt `range`. Ein Text ist eine Reihe von Zeichen, und die
for-Schleife nimmt sie nacheinander: In `for letter in "cat":` ist die Schleifenvariable `letter`
in der ersten Runde `"c"`, dann `"a"`, dann `"t"`. Drei Runden, eine pro Zeichen.

## Eine Schleife im Programm

<PythonPanel code={examples.laps} />

Die Ausgabe ist `Lap 1`, `Lap 2`, `Lap 3` und dann `Finished, last lap was 3`.

<TryThis>

- Ändere `range(1, 4)` in `range(1, 6)`. Die letzte ausgegebene Zahl ist `5`, nicht `6`.
- Ersetze `range(1, 4)` durch `"cat"`. Die Schleife gibt `Lap c`, `Lap a`, `Lap t` aus, und die letzte
  Zeile ist `Finished, last lap was t`.
- Ersetze es durch `range(3, 0, -1)`, um abwärts zu zählen: `Lap 3`, `Lap 2`, `Lap 1`.

</TryThis>

## Typische Fehler

- **Den Stopp mitzählen.** `range(1, 5)` endet bei `4`. Für die Zahlen 1 bis 5 schreibst du
  `range(1, 6)`; für fünf Runden ab 0 `range(5)`.
- **Die Schleifenvariable im Rumpf ändern.** `for i in range(3):` mit `i = i * 10` und `print(i)`
  gibt `0`, `10`, `20` aus. Die nächste Runde lässt `i` ohnehin auf die nächste Zahl von `range`
  zeigen; `range` kümmert sich nicht darum, was du mit `i` gemacht hast.
- **Die Variable nach einer leeren Schleife benutzen.** `range(0)` hat keine Zahlen, der Rumpf läuft
  nie, und die Schleifenvariable wird nie angelegt: `print(turn)` nach `for turn in range(0):` bricht mit
  `NameError: name 'turn' is not defined` ab.
- **Eine Dezimalzahl in `range`.** `range(2.5)` bricht mit
  `TypeError: 'float' object cannot be interpreted as an integer` ab; `range` zählt in ganzen Zahlen.

**Merke:** `for name in etwas:` führt den Rumpf einmal pro Element aus und lässt den Namen in jeder
Runde auf das Element zeigen. `range(stop)`, `range(start, stop)` und `range(start, stop, step)`
liefern ganze Zahlen, und der Stopp gehört nie dazu. Nach der Schleife behält die Variable ihren
letzten Wert.
