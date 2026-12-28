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

Eine Suchschleife endet auf zwei Arten: Sie findet, was sie sucht, und verlässt sich mit `break`,
oder sie geht alles durch und findet nichts. Auch auf den zweiten Fall, „nicht gefunden“, sollte das
Programm reagieren. Python hat dafür genau einen Platz: ein `else` nach der Schleife.

Die Regel ist kurz: Der `else`-Teil einer `for`- oder `while`-Schleife läuft, **wenn die Schleife ohne
`break` zu Ende ging**. Endete sie, weil die Elemente aufgebraucht waren (bei `while`: weil die
Bedingung `False` wurde), läuft der `else`-Teil. Hat `break` sie beendet, wird er übersprungen. Das
Tutorial beschreibt es hier: <DocLink doc="tutorial:loop-else" />.

Das `else` steht auf derselben Einrückung wie das `for` oder `while`, zu dem es gehört. Mit einem
`if` hat es nichts zu tun, auch wenn es dasselbe Wort ist.

## Schritt für Schritt durch den Speicher

Eine **Primzahl** ist eine ganze Zahl größer als 1, die nur durch 1 und sich selbst ohne Rest teilbar
ist. Um eine Zahl zu testen, suchst du einen **Teiler**: Probiere jede Zahl von 2 bis knapp unter ihr.
Ein Teiler bedeutet „keine Primzahl“, also bricht die Schleife ab; kein Teiler bedeutet „Primzahl“,
und das ist der Fall für das `else`.

Zuerst `9`: Drück → bis zum Ende.

<StepPlayer spec={specs.composite} trace={traces.traces.composite} />

Bei `divisor = 3` ist `9 % 3` gleich `0`. Das Programm gibt diese Zeile aus, und `break` verlässt die
Schleife. Der `else`-Teil wird übersprungen, und das Programm endet, ohne `9 is prime` auszugeben.

Jetzt `5`, das keinen Teiler hat:

<StepPlayer spec={specs.prime} trace={traces.traces.prime} />

`divisor` nimmt `2`, `3` und `4` an, und keine davon teilt `5`. Nach `4` hat die `for`-Zeile keine Zahl
mehr, und das ▶ springt nicht hinter die Schleife, sondern in den `else`-Teil, der `5 is prime`
ausgibt.

<Predict code={examples.predict} output={'0\n1\n2\ndone\n'}>

Diese Schleife hat kein `break`. Läuft der `else`-Teil, und was gibt das Programm aus?

</Predict>

## Eine Suche im Programm

<PythonPanel code={examples.prime} />

`21` ist durch `3` teilbar, die Ausgabe ist also `21 is divisible by 3`. Der `else`-Teil läuft nicht.

Auch eine `while`-Schleife kann ein `else` haben, mit derselben Regel. Die Schleife

`while n < 3:` mit `n = n + 1` im Rumpf und `else: print("finished with", n)`

endet, weil die Bedingung `False` wird, nie durch `break`, also läuft der `else`-Teil und gibt
`finished with 3` aus.

<TryThis>

- Ändere `21` in `13`. Es wird kein Teiler gefunden, die Schleife läuft aus, und das Programm gibt
  `13 is prime` aus.
- Probier `2`. `range(2, 2)` hat keine Zahlen, der Rumpf läuft nie, und der `else`-Teil gibt
  `2 is prime` aus. Das stimmt: Auch eine Schleife ohne Runden endet ohne `break`.
- Setze in der `13`-Version ein `break` als erste Zeile in den Schleifenrumpf. Der `else`-Teil wird
  jetzt übersprungen, und das Programm gibt nichts aus.

</TryThis>

## Typische Fehler

- **Das `else` unter das `if` setzen.** Ein `else` auf der Einrückung des `if` ist ein gewöhnliches
  if/else in der Schleife und gehört zum `if`: Es läuft in jeder Runde, in der das `if` `False` ist.
  Bei `21` gibt das Programm dann schon in der ersten Runde `21 is prime` aus (2 teilt 21 nicht) und
  erst danach `21 is divisible by 3`.
- **Die Randfälle vergessen.** `1` ist keine Primzahl, aber `range(2, 1)` ist leer, also gibt das
  Programm oben `1 is prime` aus. Eine Schleife kennt nur die Zahlen, die du ihr gibst; prüfe solche
  Zahlen vor der Schleife mit einem `if`.
- **Das `else` als „sonst, wenn die Schleife nicht lief“ lesen.** Es läuft nach einer Schleife, die
  vollständig lief, und nach einer, die nie lief. Nur `break` überspringt es.

**Merke:** Das `else` einer `for`- oder `while`-Schleife läuft, wenn die Schleife ohne `break` zu Ende
ging, und ist damit der natürliche Platz für „nicht gefunden“. Es steht auf der Einrückung der
Schleife, nicht des `if` darin.
