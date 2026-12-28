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

Eine Schleife läuft normalerweise, bis ihre Bedingung `False` wird oder ihre Elemente aufgebraucht
sind. Manchmal willst du früher eingreifen: Du hast gefunden, was du gesucht hast, oder die aktuelle
Runde ist uninteressant. Dafür gibt es drei kleine Anweisungen.

- `break` **verlässt die Schleife** sofort, mitten in einer Runde. Das Programm macht mit der ersten
  Zeile nach der Schleife weiter. Siehe <DocLink doc="reference:break" />.
- `continue` **überspringt den Rest der aktuellen Runde** und geht direkt zur nächsten: zum nächsten
  Element einer `for`-Schleife oder zur nächsten Prüfung der Bedingung einer `while`-Schleife.
  Siehe <DocLink doc="reference:continue" />.
- `pass` tut **nichts**. Es ist ein Platzhalter für eine Stelle, an der Python eine Zeile braucht, du
  aber noch nichts zu sagen hast. Siehe <DocLink doc="reference:pass" />.

Alle drei stehen meist in einem `if`, denn sie ergeben nur Sinn, wenn etwas eingetreten ist.

## Schritt für Schritt durch den Speicher

Ein typischer Einsatz ist die **Suche**: Du gehst die Elemente durch und hörst auf, sobald du eines
gefunden hast. Das Programm unten sucht das erste Leerzeichen in einem Text und zählt, wie viele
Zeichen davor stehen. Drück → bis zum Ende.

<StepPlayer spec={specs.search} trace={traces.traces.search} />

Achte darauf, was beim Leerzeichen passiert:

- Bei den ersten drei Zeichen ist das `if` `False`, also geht das ▶ weiter zu
  `position = position + 1` und dann zurück zur `for`-Zeile, die `char` auf das nächste Zeichen
  zeigen lässt.
- Beim vierten Zeichen ist `char` gleich `" "`. Das `if` ist `True`, und `break` läuft.
- Das ▶ geht nicht zurück zu `for`. Es springt aus der Schleife zur `print`-Zeile. `position` ist `3`,
  die Anzahl der Zeichen vor dem Leerzeichen, und `char` zeigt noch auf `" "`: Die Schleifenvariable
  behält ihren Wert nach der Schleife, wie zuvor.

<Predict code={examples.predict} output={'1\n2\n4\n5\n'}>

Bei `n` gleich `3` läuft das `continue`. Was gibt das aus?

</Predict>

## Eine Suche im Programm

<PythonPanel code={examples.search} />

Die Ausgabe ist `First space at position 3`.

<TryThis>

- Ersetze `break` durch `continue`. Das Leerzeichen wird jetzt übersprungen, aber die Schleife läuft
  weiter und zählt die 7 anderen Zeichen: `First space at position 7`.
- Ersetze `break` durch `pass`. In dieser Runde passiert nichts, das Leerzeichen wird also mitgezählt,
  und das Programm gibt `First space at position 8` aus.
- Ändere den Text in `"teatime"`. Es gibt kein Leerzeichen, das `if` wird nie `True`, und die Schleife
  läuft bis zum Ende: `First space at position 7`. Diese Antwort ist falsch, denn es gibt gar kein
  Leerzeichen. Das nächste Modul zeigt einen sauberen Weg, diesen Fall zu bemerken.

</TryThis>

## Typische Fehler

- **Erwarten, dass `break` alle Schleifen verlässt.** Es verlässt nur die Schleife, in der es steht,
  die innerste. Im Programm unten beendet `break` in jeder Runde der äußeren Schleife die innere,
  darum gibt es `0 0`, `1 0` und `2 0` aus.
- **`continue` in einer `while`-Schleife vor der Änderung des Zählers.** In `while n < 5:` mit
  `if n == 2: continue` vor `n = n + 1` erreicht `n` die `2` und kommt nicht weiter: Jede Runde springt
  zurück zur Prüfung, ohne den Zähler zu erreichen. Die Schleife ist endlos.
- **Ein leerer Rumpf.** Nach einem Doppelpunkt braucht Python mindestens eine Zeile. Ein `if`, unter
  dem nichts eingerückt steht, bricht mit
  `IndentationError: expected an indented block after 'if' statement on line 2` ab. Schreib dort
  `pass`, bis du weißt, was hineingehört.

<PythonPanel code={examples.nested} />

**Merke:** `break` verlässt die innerste Schleife sofort, `continue` springt zur nächsten Runde, und
`pass` tut nichts, füllt aber einen Rumpf, der nicht leer sein darf. Eine Suchschleife hat typisch
`if gefunden: break`.
