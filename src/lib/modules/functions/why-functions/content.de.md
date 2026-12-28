<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Funktionen hast du schon benutzt: `print("hi")` ist ein **Aufruf** der Funktion `print`. Jemand hat
die Anweisungen zum Ausgeben einmal geschrieben, ihnen den Namen `print` gegeben, und jetzt kann
jedes Programm sie mit einem Wort ausführen. In diesem Kapitel schreibst du solche benannten Blöcke
selbst.

## Dieselben Zeilen immer wieder

Angenommen, ein Programm gibt eine Einkaufsliste aus und will zwischen den Teilen eine Trennlinie
haben. Ohne Funktion schreibst du diese Linie jedes Mal neu hin, und willst du später eine andere
Linie, änderst du sie an jeder Stelle. Eine **Funktion** ist ein Codeblock mit einem Namen: Du
schreibst die Zeilen einmal und führst sie über den Namen aus, so oft du willst.

Eine Funktion legst du mit einer `def`-Anweisung an (kurz für „define“, englisch für „definieren“).
Eine Zeile aus `def`, dem Namen, `()` und einem Doppelpunkt `:` wird vom **Rumpf** gefolgt: den
Zeilen, die zur Funktion gehören, eingerückt um vier Leerzeichen. Die Python-Referenz beschreibt das
unter Funktionsdefinitionen: <DocLink doc="reference:def" />.

<PythonPanel code={examples.list} />

Die Ausgabe hat die Linie zwischen den Teilen, zweimal. Was in diesem Programm passiert:

- `def separator():` legt die Funktion an und lässt den Namen `separator` auf sie zeigen. **Eine
  Funktion zu definieren, führt nichts aus.** Python merkt sich den Rumpf nur für später.
- `separator()` ist ein **Aufruf**: der Name, gefolgt von Klammern. Erst jetzt laufen die Zeilen
  des Rumpfs. Ist der Rumpf fertig, geht das Programm mit der Zeile nach dem Aufruf weiter.

Eine Funktion bringt also dreierlei. Sie erspart dir **Wiederholung**, und die Änderung an der
Trennlinie passiert an einer Stelle. Sie gibt einer Gruppe von Zeilen einen **Namen**, der sagt, was
sie tut: `separator()` liest sich besser als ein `print` voller Striche. Und sie lässt dich ein
langes Programm in kleine Schritte **zerlegen**, die du einzeln verstehen, testen und
**wiederverwenden** kannst. <DocLink doc="tutorial:functions" /> führt im offiziellen Tutorial durch
die Grundlagen.

<Predict code={examples.predict} output={'Start\nHello!\nHello!\n'}>

Die Funktion `hello` wird einmal definiert und zweimal aufgerufen. Was gibt das Programm aus, und in
welcher Reihenfolge?

</Predict>

<TryThis>

- Ändere im Feld oben die Striche in `separator` zu `"========"` und führe es erneut aus. An wie
  vielen Stellen musstest du etwas ändern?
- Füge am Ende einen dritten Aufruf `separator()` hinzu.
- Lösche die beiden `separator()`-Zeilen in der Mitte und führe es erneut aus. Die Funktion ist
  definiert, aber niemand ruft sie auf. Was fehlt in der Ausgabe?

</TryThis>

## Typische Fehler

- **Die Klammern vergessen.** `separator` allein ist nur der Name der Funktion; es führt nichts aus.
  Der Aufruf braucht `()`: `separator()`.
- **Aufrufen, bevor sie definiert ist.** Python läuft von oben nach unten, und der Name existiert
  erst, wenn das `def` gelaufen ist. Ein Aufruf über dem `def` bricht mit
  `NameError: name 'greet' is not defined` ab.
- **Ein Rumpf ohne Einrückung.** Die Zeilen der Funktion müssen eingerückt sein. Sonst bricht Python
  mit `IndentationError: expected an indented block after function definition on line 1` ab.

**Merke:** Eine Funktion ist ein benannter Codeblock. `def name():` und ein eingerückter Rumpf
definieren sie, ohne etwas auszuführen; `name()` ruft sie auf und führt den Rumpf aus, so oft du
willst. Funktionen sparen Wiederholung, geben Schritten einen Namen und zerlegen ein Programm in
Teile.
