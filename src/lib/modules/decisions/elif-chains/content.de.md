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

`if` und `else` wählen zwischen zwei Blöcken. Oft gibt es mehr als zwei Fälle: Eine Note kann A, B, C
oder schlechter sein. Dafür setzt du `elif` (kurz für „else if“, auf Deutsch „sonst wenn“) zwischen
`if` und `else`. Jedes `elif` hat eine eigene Bedingung und einen eigenen Block. Zusammen bilden sie
eine **elif-Kette**.

<PythonPanel code={examples.grade} />

Die Ausgabe ist `Grade: C`. Python prüft die Bedingungen von oben nach unten. Sobald eine `True` ist,
führt es diesen Block aus und **überspringt den Rest der Kette**, auch alle Bedingungen darunter. Das
abschließende `else` fängt alles auf, was keine Bedingung darüber getroffen hat, und es ist optional.

## Der Kette folgen

In der Schritt-Ansicht ist `score` gleich `74`. Sieh zu, wie die ▶-Marke die Kette hinunterwandert:
Zeile 2 fragt `74 >= 90` (`False`), Zeile 4 fragt `74 >= 80` (`False`), Zeile 6 fragt `74 >= 70`
(`True`). Der Block in Zeile 7 setzt `grade`. Danach springt die ▶-Marke am `else`-Block vorbei zu
Zeile 10.

<StepPlayer spec={specs.grade} trace={traces.traces.grade} />

Weil die Kette beim ersten `True` endet, kannst du bei jeder Bedingung die Hälfte weglassen. Wenn
Zeile 6 erreicht ist, weiß Python schon, dass `score` unter 80 liegt, also genügt `score >= 70`: Du
musst nicht `score >= 70 and score < 80` schreiben.

## Die Reihenfolge zählt

Was passiert, wenn du die schwächste Bedingung nach vorn setzt?

<PythonPanel code={examples.wrongOrder} />

Eine Punktzahl von `94` ergibt `Grade: C`. Die erste Bedingung, `score >= 70`, ist für 94 `True`, also
endet die Kette sofort, und die Bedingung für `A` wird nie gefragt. Ordne die Bedingungen vom
Speziellsten zum Allgemeinsten: bei `>=` die höchste Grenze zuerst, bei `<` die niedrigste.

<Predict code={examples.predict} output={'big\nmedium\n'}>

Das sind drei getrennte `if`-Anweisungen, keine Kette. Was geben sie aus?

</Predict>

Getrennte `if`-Anweisungen stellen jede ihre eigene Frage, also können mehrere laufen. Eine Kette mit
`elif` führt **höchstens einen** Block aus. Nimm `elif`, wenn sich die Fälle ausschließen, und
getrennte `if`s, wenn nicht.

<TryThis>

- Probier im ersten Feld `score = 90`, dann `score = 89`, dann `score = 69`. Welche Noten bekommst du?
  Jede Grenze gehört zur höheren Note, weil die Bedingungen `>=` verwenden.
- Ändere im ersten Feld beide `elif` in `if` und setz `score = 95`. Die Note wird `C`: Alle drei
  Bedingungen sind wahr, alle drei Blöcke laufen nacheinander, und der letzte gewinnt.

</TryThis>

## Typische Fehler

- **Bedingungen in der falschen Reihenfolge.** Wie oben: Eine breite Bedingung vor einer engen
  verdeckt sie. Läuft ein Block nie, prüf, was die Bedingungen darüber schon abfangen.
- **`if` statt `elif`.** Bei getrennten `if`s können mehrere Blöcke laufen, und ein späteres `else`
  gehört nur zum letzten `if`.
- **Ein fehlender Doppelpunkt nach `elif` oder `else`.** Wie `if` brauchen beide den Doppelpunkt:
  `else` ohne ihn ergibt `SyntaxError: expected ':'`.

**Merke:** In einer `if`/`elif`/`else`-Kette prüft Python die Bedingungen von oben nach unten und führt
nur den Block der ersten `True`-Bedingung aus; der Rest wird übersprungen. Setz die speziellste
Bedingung zuerst und nimm `else` für alles Übrige.
