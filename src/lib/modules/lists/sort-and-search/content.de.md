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

Listen kommen oft in der Reihenfolge an, in der etwas passiert ist: die Rundenzeiten eines Rennens,
die Preise, wie sie eingetippt wurden. Dieses Modul bringt so eine Liste in Reihenfolge, findet
ihren kleinsten und größten Wert und sucht einen Wert darin.

## Zwei Wege zum Sortieren

Python hat zwei Werkzeuge, um Zahlen von klein nach groß zu sortieren, und sie unterscheiden sich in
einem wichtigen Punkt.

- `sorted(times)` ist eine Funktion. Sie baut eine **neue** Liste in Reihenfolge und lässt `times`,
  wie es war.
- `times.sort()` ist eine **Methode**, eine Funktion, die zu einer Liste gehört und mit einem Punkt
  aufgerufen wird. Sie ordnet die Liste **an Ort und Stelle** um: dasselbe Listenobjekt, nur in
  neuer Reihenfolge. Sie gibt nichts zurück, also den Wert `None`.

Beide nehmen die Option `reverse=True` für die Reihenfolge von groß nach klein. Die Optionen
beschreibt <DocLink doc="howto:sorting" />, die Funktion selbst <DocLink doc="sorted" />.

<PythonPanel code={examples.order} />

Die erste Zeile ist `[11.9, 12.1, 12.8, 13.4]` von `sorted(times)`. Die zweite ist
`[12.8, 11.9, 13.4, 12.1]`: `times` ist noch, wie es eingetippt wurde. Nach `times.sort()` steht dort
`[11.9, 12.1, 12.8, 13.4]`, und nach `times.sort(reverse=True)` steht dort `[13.4, 12.8, 12.1, 11.9]`.

## Eine neue Liste oder dieselbe Liste

Drücke → oder **Abspielen**. Achte darauf, welche Namen auf welches Listenobjekt zeigen.

<StepPlayer spec={specs.order} trace={traces.traces.order} />

- Nach `ranked = sorted(times)` gibt es **zwei** Listenobjekte: `times` ist unberührt, und `ranked`
  zeigt auf eine neue Liste mit denselben Zahlen in Reihenfolge.
- `same = times` gibt der ersten Liste einen zweiten Namen: kein neues Objekt, wie bei jeder
  Zuweisung einer Liste.
- `times.sort()` ändert die erste Liste an Ort und Stelle. `times` und `same` zeigen jetzt beide die
  sortierten Zahlen, weil sie ein Objekt sind. `ranked` hing nie damit zusammen und ändert sich nicht.
- `result` enthält `None`: `sort()` hat nichts zurückgegeben. Die letzte Zeile gibt `None` aus.

<Predict code={examples.predict} output={'None\n'}>

Ein häufiger Ausrutscher: Der Programmierer will die sortierte Liste und weist das Ergebnis von
`sort()` dem Namen wieder zu. Was gibt die letzte Zeile aus?

</Predict>

Die Methode hat die Liste sortiert und `None` zurückgegeben, und die Zuweisung lässt `times` dann auf
`None` zeigen. Die Liste selbst ist verloren. Schreibe `times.sort()` in eine eigene Zeile oder nimm
`times = sorted(times)`.

## Kleinster, größter, Summe

`min()`, `max()` und `sum()` betrachten eine ganze Liste und geben einen Wert zurück. Sie tun, was
die Akkumulator- und Maximum-Schleifen aus den Schleifenmustern von Hand tun (siehe <DocLink doc="min" />, <DocLink doc="max" />
und <DocLink doc="sum" />). Mit `len()` bekommst du einen Durchschnitt.

<PythonPanel code={examples.extremes} />

Die Ausgabe ist `11.9`, `13.4`, `4` und `12.55`: die schnellste Zeit, die langsamste, die Anzahl der
Zeiten und ihre Summe geteilt durch diese Anzahl.

Sortieren geht auch mit Text. Die Wörter kommen in alphabetische Reihenfolge, wobei alle
Großbuchstaben vor den Kleinbuchstaben stehen, also kommt `"Zoe"` vor `"amy"`. Die Option `key=len`
sortiert nach dem Ergebnis von `len()` für jedes Element, hier der Länge des Worts. Um eine Liste
ohne Sortieren umzudrehen, gibt es `reversed()`; es braucht `list(...)` drumherum, um wieder eine
Liste zu liefern (<DocLink doc="reversed" />). Die Methode `times.reverse()` dreht eine Liste an Ort
und Stelle um und gibt wie `sort()` `None` zurück.

<PythonPanel code={examples.words} />

Die drei Zeilen sind `['apple', 'fig', 'kiwi', 'pear']`, `['fig', 'pear', 'kiwi', 'apple']` (das
kürzeste zuerst; gleich lange Wörter behalten ihre alte Reihenfolge) und
`['kiwi', 'apple', 'pear', 'fig']`, die ursprüngliche Liste von hinten.

## Ist es da? Wo?

- `x in items` ist `True`, wenn der Wert irgendwo in der Liste steht, sonst `False`
  (<DocLink doc="reference:membership" />).
- `items.index(x)` ist die Position des **ersten** Treffers, ab 0 gezählt.
- `items.count(x)` sagt, wie oft der Wert vorkommt.

<PythonPanel code={examples.search} />

Die Ausgabe ist `True`, `False`, `0` und `2`: `12.1` steht in der Liste, `9.9` nicht, die erste `12.8`
steht an Position 0, und `12.8` kommt zweimal vor. Die Methoden von Listen stehen
in <DocLink doc="tutorial:more-on-lists" /> und <DocLink doc="types:list" />.

## Von Hand suchen

Hinter `in` und `index()` steckt ein **Algorithmus**, ein festes Rezept aus Schritten: Sieh dir die
Elemente nacheinander an, bis du das gesuchte findest oder keine mehr übrig sind. Das ist eine
**lineare Suche**. Sie selbst zu schreiben ist eine gute Übung, denn dieselbe Idee steckt hinter
vielen Aufgaben. Das Programm beginnt mit `position = -1`, einem verbreiteten Zeichen für "nicht gefunden". Findet
die Schleife das Ziel, speichert sie die Position in `position` und verlässt die Schleife mit `break`.

<PythonPanel code={examples.find} />

Die Ausgabe ist `2`: Die Schleife hört bei 13.4 früh auf, weil `break` sie beendet. Bei einem Ziel
wie `9.9` muss sie sich alle vier Elemente ansehen, und `position` bleibt `-1`. Je länger die Liste, desto mehr Arbeit:
Bei einer Million Elementen können es eine Million Schritte sein.

<TryThis>

- Füge im ersten Feld `times.reverse()` hinzu und gib `times` aus: Die Liste ist an Ort und Stelle
  umgedreht.
- Ändere die Zeile mit `key=len` zu `key=len, reverse=True`: Die längsten Wörter kommen zuerst.
- Setze `target` auf `11.9`, dann auf `9.9`, und zähle jeweils die Runden, die die Schleife braucht.

</TryThis>

## Typische Fehler

- **Das Ergebnis von `sort()` zuweisen.** `times = times.sort()` lässt `None` in `times`, und ein
  späteres `times[0]` bricht mit `TypeError: 'NoneType' object is not subscriptable` ab. Dasselbe
  gilt für `reverse()`.
- **`index()` mit einem fehlenden Wert.** `times.index(9.9)` bricht mit
  `ValueError: list.index(x): x not in list` ab (<DocLink doc="ValueError" />). Frage zuerst
  `if 9.9 in times:` oder nimm die Suchschleife von oben.
- **Gemischte Typen sortieren.** `sorted([3, "two", 1])` bricht mit
  `TypeError: '<' not supported between instances of 'str' and 'int'` ab: Python kann nicht sagen, ob
  Text kleiner als eine Zahl ist.
- **Erwarten, dass `sorted()` die Liste ändert.** Es baut nur eine neue. Wenn du das Ergebnis nicht
  benutzt, scheint nichts zu passieren.

**Merke:** `sorted(items)` gibt eine neue sortierte Liste zurück und lässt `items` in Ruhe;
`items.sort()` sortiert dieselbe Liste und gibt `None` zurück, weise es also nie zu. `min`, `max` und
`sum` fassen eine Liste zusammen, `in`, `index()` und `count()` durchsuchen sie, und eine Schleife,
die ein Element nach dem anderen prüft, ist eine lineare Suche.
