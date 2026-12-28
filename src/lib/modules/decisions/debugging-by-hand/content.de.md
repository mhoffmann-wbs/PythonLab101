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

Manche Fehler stoppen das Programm mit einer Fehlermeldung: Die sind leicht, denn Python nennt dir die
Zeile. Schwieriger sind **Bugs**, bei denen das Programm ohne Fehler läuft und das falsche Ergebnis
liefert. Nichts zeigt auf das Problem, du musst es selbst finden. Das ist **Debugging** (Fehlersuche),
und die Methode ist immer gleich: Finde heraus, was das Programm Schritt für Schritt tut, und suche die
erste Stelle, an der das von deinem Plan abweicht.

## Der Shop, der zu viel verlangt

Ein Shop verspricht: Bestellungen ab 50 versenden wir kostenlos, kleinere kosten 5. Dieses Programm soll
das tun. Führ es aus:

<PythonPanel code={examples.shipping} />

Es gibt `Shipping: 5` aus, aber die Bestellung beträgt genau 50, also müsste es `Shipping: 0` heißen.
Das Programm hat keinen Fehler, Python kann also nicht helfen. Zeit, ihm zu folgen.

## Von Hand verfolgen

Nimm ein Blatt Papier. Schreib für jede Zeile, die läuft, eine Reihe, und für jede Variable eine
Spalte. Trag die Werte ein, nachdem die Zeile gelaufen ist. Für dieses Programm:

```text
line  runs                      total  shipping
1     total = 30 + 20           50     -
2     is 50 > 50 ?  False       50     -
5     shipping = 5              50     5
6     print("Shipping:", ...)   50     5
```

Zeile 2 ist die Überraschung: `50 > 50` ist `False`, also wird der `if`-Block übersprungen, und der
`else`-Block setzt 5. Die Schritt-Ansicht führt genau diese Tabelle für dich; die ▶-Marke überspringt
Zeile 3.

<StepPlayer spec={specs.shipping} trace={traces.traces.shipping} />

Vergleiche deine Tabelle mit dem Player: dieselben Zeilen, dieselben Werte. Eine selbst gemachte
Tabelle lohnt sich trotzdem: Sie zwingt dich zu sagen, was jede Zeile tut, nicht, was du hoffst, dass
sie tut. Weichen Player und Tabelle voneinander ab, hast du ein Missverständnis über Python gefunden,
und das ist ebenfalls wertvoll.

## Mit print hineinschauen

Ist das Programm lang oder kannst du die Schritt-Ansicht nicht benutzen, frag das Programm selbst. Setz
ein `print` ein, das die Werte zeigt, bei denen du unsicher bist, direkt vor die Zeile, der du
misstraust:

<PythonPanel code={examples.debug} />

Die zusätzliche Zeile gibt `debug: total is 50 and the test is False` aus. Jetzt ist es klar: Der Test
`total > 50` ist für 50 `False`. Die Lösung liegt an der Grenze: „50 oder mehr“ heißt `>=`. Ändere `>`
in `>=`, und das Ergebnis ist `Shipping: 0`. Lösch die Debug-Zeile danach wieder.

<Predict code={examples.predict} output={'10 5\n'}>

Verfolge es zuerst von Hand, mit einer Spalte für `a` und einer für `b`. Was gibt das Programm aus?

</Predict>

<TryThis>

- Ändere im Shop-Programm `total > 50` in `total >= 50` und führ es aus.
- Teste die **Grenzen**, nicht nur einen Wert: Setz `total` auf `49`, `50` und `51`, für die korrigierte
  und für die fehlerhafte Version. Nur bei 50 verhalten sie sich verschieden. Deshalb versteckt sich
  dieser Bug so gut: Die meisten Werte funktionieren.

</TryThis>

## Typische Fehler

- **Raten, statt hinzusehen.** Hier ein `>` ändern, dort eine Zahl, bis es klappt: Dann weißt du nicht,
  warum. Such zuerst die Zeile, in der die Werte von deiner Tabelle abweichen, und ändere dann genau
  diese Zeile.
- **Nur einen Wert testen.** Ein Vergleich ist nur an seiner Grenze falsch, also prüf knapp darunter,
  genau darauf und knapp darüber.
- **Die Debug-Ausgaben stehen lassen.** Entferne sie, wenn du fertig bist, sonst wird die Ausgabe des
  Programms unübersichtlich.

**Merke:** Bei einem Bug ohne Fehlermeldung verfolgst du das Programm von Hand mit einer Tabelle der
Variablen pro Zeile oder lässt `print` die Werte zeigen und suchst die erste Zeile, in der die
Wirklichkeit von deinem Plan abweicht. Prüfe die Grenzen jedes Vergleichs.
