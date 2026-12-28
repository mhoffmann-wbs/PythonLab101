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

Eine Funktion wird nützlich, wenn sie etwas zum Arbeiten bekommen und ein Ergebnis zurückgeben kann.
In `def area(width, height):` sind `width` und `height` **Parameter**: Namen, die der Rumpf der
Funktion benutzen kann und deren Werte bei jedem Aufruf eingesetzt werden. Die Werte, die du im
Aufruf `area(4, 5)` übergibst, sind die **Argumente**. Die Anweisung `return` beendet die Funktion
und gibt einen Wert an die Stelle des Aufrufs zurück; dieser Wert heißt **Rückgabewert**. Details
stehen unter <DocLink doc="reference:return" />. Die beiden Begriffe stehen auch im
Glossar: <DocLink doc="glossary:parameter" /> und <DocLink doc="glossary:argument" />.

## Schritt für Schritt durch den Speicher

Jeder Aufruf braucht einen Platz für seine eigenen Namen: die Parameter und alles, was die Funktion
zuweist. Python legt dafür neben dem Kasten **Global** einen neuen Kasten an, einen **Frame**
(englisch für „Rahmen“). Die Schritt-Ansicht unten zeigt, wie der Frame von `area` für den Aufruf
erscheint und wieder verschwindet. Drück → oder **Abspielen**.

<StepPlayer spec={specs.area} trace={traces.traces.area} />

Achte auf diese Schritte:

- `def` lässt den Namen `area` auf ein Funktionsobjekt zeigen, so wie eine Zuweisung es bei einem
  Wert tut. Vom Rumpf ist noch nichts gelaufen, und einen Frame für `area` gibt es nicht.
- Der Aufruf `area(4, 5)` legt den Frame `area` an. Die Parameter `width` und `height` sind Namen
  darin und zeigen auf die Argumente `4` und `5`. Die erste Zeile des Rumpfs läuft in diesem Frame.
- `return result` beendet den Aufruf. Der Schritt zeigt den Rückgabewert `20`, der Frame ist noch
  da; im nächsten Schritt ist er weg, samt `width`, `height` und `result`. Der Wert `20` bleibt: Er
  wird an die Stelle des Aufrufs gesetzt, also lässt `room = area(4, 5)` den Namen `room` auf `20`
  zeigen.

Die Namen eines Frames gibt es nur, solange der Aufruf läuft. Danach ist `result` weg, und `room`
hält, was zurückgegeben wurde.

<Predict code={examples.predict} output={'HI\nNone\n'}>

`shout` gibt ihr Wort in Großbuchstaben aus, hat aber kein `return`. Was zeigt das zweite `print`?

</Predict>

## Eine Funktion in einem Programm

Der Aufruf `area(4, 5)` ist ein Ausdruck mit einem Wert, du kannst ihn also wie jeden Wert benutzen:
zuweisen, ausgeben, damit rechnen.

<PythonPanel code={examples.area} />

Die Ausgabe ist `20`, dann `7` (6 plus 1). Beide Aufrufe von `area` führen denselben Rumpf mit
anderen Argumenten aus, und jeder bekommt seinen eigenen Frame.

<TryThis>

- Ruf `area` mit `(10, 3)` auf und gib das Ergebnis aus.
- Füge `area` einen dritten Parameter `depth` hinzu und gib `width * height * depth` zurück. Was passiert mit den
  beiden bestehenden Aufrufen?
- Drück in der Schritt-Ansicht oben auf **Code bearbeiten**, setz `print(result)` hinter die
  `return`-Zeile und geh Schritt für Schritt durch. Läuft sie?

</TryThis>

## Was eine Funktion ohne return zurückgibt

`print` zeigt etwas auf dem Bildschirm; `return` gibt dem Programm einen Wert. Das sind zwei
verschiedene Dinge. Erreicht eine Funktion ihr Ende ohne `return`, gibt sie den besonderen Wert
**None** zurück (<DocLink doc="None" />, „nichts“). Das zeigt das Predict: `shout("hi")` hat nebenbei
`HI` ausgegeben, und die Variable `result` hält `None`. Willst du das Ergebnis einer Funktion später
verwenden, gib es mit `return` zurück.

`return` **beendet die Funktion auch sofort**: Zeilen danach laufen im selben Aufruf nicht mehr. Das
eignet sich gut für einen frühen Ausstieg:

<PythonPanel code={examples.early} />

Bei `-4` beendet das erste `return` den Aufruf, und die letzte Zeile der Funktion läuft nie; bei `7`
trifft das `if` nicht zu, und das letzte `return` liefert die Antwort. Die Ausgabe ist `negative`,
dann `not negative`.

## Typische Fehler

- **Ausgeben statt zurückgeben.** Eine Funktion, die nur `print` aufruft, kann ihr Ergebnis nicht
  weitergeben: `total = shout("hi") + 1` scheitert, weil `shout` `None` zurückgab. Nimm `return` und
  lass den Aufrufer entscheiden, was ausgegeben wird.
- **Vergessen, dass `return` die Funktion beendet.** Zeilen danach laufen nie.
- **Lokale Namen einer Funktion außerhalb benutzen.** `result` in `area` gibt es nur während des
  Aufrufs; `print(result)` nach dem Aufruf ist ein `NameError`. Nimm den Wert aus dem Rückgabewert.
  Mehr dazu in <DocLink doc="tutorial:scopes" />.

**Merke:** Parameter sind die Namen, die eine Funktion bekommt; Argumente sind die Werte im Aufruf.
Jeder Aufruf bekommt einen eigenen Frame, der verschwindet, wenn der Aufruf vorbei ist. `return`
beendet die Funktion und gibt einen Wert zurück; ohne `return` gibt eine Funktion `None` zurück.
