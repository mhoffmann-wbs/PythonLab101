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

Die meisten Schleifen, die du schreibst, sind Abwandlungen weniger Grundformen. Wenn du sie
erkennst, ist eine neue Aufgabe oft eine, die du schon einmal gelöst hast.

## Drei Muster mit je einer Variable

Alle drei gehen die Ziffern einer Ticketnummer durch, ein Zeichen pro Runde, und machen mit `int()`
aus jedem Zeichen eine Zahl.

- Ein **Akkumulator** sammelt ein Ergebnis Runde für Runde. Du gibst ihm vor der Schleife einen
  Startwert (`total = 0`) und addierst in jeder Runde dazu: `total = total + digit`. Nach der
  Schleife ist `total` die Summe.
- Ein **Zähler** ist ein Akkumulator, der 1 addiert, aber nur, wenn etwas zutrifft. `evens` beginnt
  bei 0 und wächst um 1, wenn die Ziffer gerade ist, also wenn der Rest der Division durch 2 gleich 0
  ist (`digit % 2 == 0`).
- Ein **Maximum** merkt sich den besten Wert bisher. `biggest` beginnt bei 0, und eine Ziffer ersetzt
  ihn, wenn sie größer ist: `if digit > biggest:`. Für ein Minimum drehst du den Vergleich um.

<PythonPanel code={examples.ticket} />

Das Programm gibt `Sum: 22 even digits: 3 biggest: 8` aus: Die Ziffern sind 4, 8, 2, 7 und 1, die
geraden sind 4, 8 und 2.

<TryThis>

- Ändere das Ticket in `"90417"`. Die Summe ist 21, es gibt 2 gerade Ziffern (0 und 4), und die größte
  ist 9.
- Füge eine vierte Variable `odds` hinzu, die die ungeraden Ziffern zählt. Zusammen mit `evens` muss
  sie die Anzahl der Ziffern ergeben.

</TryThis>

## Eine Schleife in einer Schleife

Der Rumpf einer Schleife kann eine weitere Schleife enthalten. Für jede Runde der **äußeren**
Schleife läuft die **innere** Schleife alle ihre Runden, von vorn. Das klassische Beispiel ist ein
Einmaleins: Die äußere Schleife geht die Zeilen durch, die innere die Spalten jeder Zeile.

Dazu kommt ein neues Detail. `print` beendet normalerweise seine Zeile, sodass das nächste `print`
in einer neuen Zeile beginnt. Die Option `end=` ändert, was `print` am Ende schreibt: `end=" "`
schreibt ein Leerzeichen, `end=""` nichts, und die nächste Ausgabe setzt sich in derselben Zeile
fort. Ein `print()` ohne Inhalt beendet dann die Zeile. Die Optionen von `print` stehen
unter <DocLink doc="print" />.

<StepPlayer spec={specs.table} trace={traces.traces.table} />

Achte auf `row` und `col`:

- `row` bleibt `1`, während `col` `1`, `2`, `3` durchläuft. Erst wenn die innere Schleife aufgebraucht
  ist, macht das ▶ mit `print()` weiter, das die erste Zeile beendet, und springt dann zur äußeren
  `for`-Zeile.
- In der zweiten Runde der äußeren Schleife ist `row` gleich `2`, und die innere Schleife beginnt
  wieder bei `col = 1`. Bis die innere `for`-Zeile läuft, hält `col` noch die `3` aus der Runde davor.
- Die Ausgabe wächst um eine Zahl pro innerer Runde und um einen Zeilenumbruch pro äußerer Runde.

<Predict code={examples.predict} output={'xxx|\nxxx|\n'}>

Die äußere Schleife läuft 2 Runden, die innere 3. Jede innere Runde gibt `x` ohne Zeilenumbruch aus.
Was gibt das Programm aus?

</Predict>

Hier ist eine 3-mal-3-Tabelle im Panel.

<PythonPanel code={examples.table} />

Die drei Zeilen sind `1 2 3 `, `2 4 6 ` und `3 6 9 `. Jede endet mit dem Leerzeichen, das `end=" "`
geschrieben hat.

<TryThis>

- Ändere beide `range(1, 4)` in `range(1, 5)` für eine 4-mal-4-Tabelle.
- Entferne die Zeile mit `print()`. Jetzt stehen alle Zahlen in einer Zeile: `1 2 3 2 4 6 3 6 9 `.
- Ändere `end=" "` in `end=", "`, um die Zahlen mit Kommas zu trennen.

</TryThis>

## Typische Fehler

- **Den Akkumulator in der Schleife starten.** Steht `total = 0` im Rumpf, wird er in jeder Runde
  zurückgesetzt, und am Ende bleibt nur die letzte Ziffer: Das Beispiel unten gibt `1` statt `22`
  aus. Setze den Startwert vor die Schleife.
- **Ein Startwert, der nicht zu den Daten passt.** `biggest = 0` funktioniert bei Ziffern, die nie
  negativ sind. Sind alle Zahlen negativ, bliebe es bei `0`, einem Wert, der in den Daten gar nicht vorkommt.
- **Die Schleifen verwechseln.** Die innere Schleife läuft am schnellsten: In der Tabelle ändern sich
  die Spalten in jedem Schritt, die Zeile nur einmal pro Zeile.

<PythonPanel code={examples.resetTotal} />

**Merke:** Ein Akkumulator startet vor der Schleife mit einem Wert und ändert sich in jeder Runde; ein
Zähler addiert 1, wenn etwas zutrifft; ein Maximum behält den besten Wert bisher. Bei verschachtelten
Schleifen läuft die innere für jede Runde der äußeren komplett durch, und `print(..., end=" ")`
setzt eine Zeile fort, statt sie zu beenden.
