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

Eine Liste hält alle ihre Werte gleichzeitig. Manchmal brauchst du die Werte aber nur nacheinander,
oder es sind so viele (oder unendlich viele), dass eine Liste zu groß wäre. Ein **Generator** ist ein
Objekt, das seine Werte **auf Abruf** erzeugt: Er berechnet den nächsten erst, wenn du ihn verlangst.
Er ist eine Art Iterator, das Objekt aus dem Modul über `map` und `filter`, das einen Wert nach dem anderen herausgibt
(siehe <DocLink doc="glossary:generator" />).

Einen Generator machst du mit einer Funktion, die das Schlüsselwort `yield` enthält. Eine solche Funktion
heißt **Generatorfunktion**. Ihr Aufruf führt **keine** Zeile aus, er gibt nur ein Generatorobjekt zurück.
Erst `next(g)` (<DocLink doc="next" />) lässt den Rumpf bis zum nächsten `yield` laufen, gibt den Wert
dahinter heraus und **pausiert** genau dort, mit allen lokalen Namen. Das nächste `next(g)` macht direkt
nach diesem `yield` weiter (<DocLink doc="reference:yield" />, <DocLink doc="tutorial:generators" />).

## Speicher-Schritte

Drücke → oder **Abspielen** und beobachte den Generator `g` und den Frame von `countdown`.

<StepPlayer spec={specs.countdown} trace={traces.traces.countdown} />

Achte auf diese Schritte:

- `g = countdown(3)` führt keine Zeile von `countdown` aus. `g` zeigt jetzt auf einen **neuen Generator**,
  und einen Frame `countdown` gibt es noch nicht. In der Speicheransicht steht beim Generator **nicht gestartet**.
- Das erste `next(g)` lässt den Frame erscheinen: `countdown` beginnt zu laufen, `n` ist `3`. Bei `yield n`
  gibt der Generator `3` heraus und pausiert. Der Frame verschwindet, aber der Generator zeigt nun **pausiert** und hält weiter sein lokales `n` mit dem Wert `3`. Das `print` zeigt `3`.
- Das zweite `next(g)` bringt **denselben** Frame zurück: `countdown` macht weiter, wo er pausiert hat, führt
  `n -= 1` aus, geht um die Schleife und gibt `2` heraus.
- Die `for`-Schleife ruft `next` für dich auf und macht dort weiter, wo der Generator pausiert hat: Sie
  bekommt `1`. Danach endet die Schleife in `countdown`, der Rumpf endet, und der Generator zeigt
  **fertig**. Die `for`-Schleife hört stillschweigend auf. Die Ausgabe ist `3`, `2`, `1`.

## Wenn die Werte ausgehen

Wenn der Rumpf endet, hat der Generator keine Werte mehr. Fragst du mit `next` noch einmal, löst das den
Fehler `StopIteration` aus (<DocLink doc="StopIteration" />). `next(g, default)` gibt stattdessen deinen
Standardwert zurück. Ein Generator ist außerdem **nach einem Durchlauf verbraucht**, wie `map`: Eine
zweite Schleife oder `list(g)` findet nichts.

<PythonPanel code={examples.finished} />

Die Ausgabe ist `2`, `1`, `done` und `[]`; das letzte `next(g)` endet mit dem Fehler `StopIteration`. Die
`for`-Schleife fängt das für dich ab, deshalb endet eine Schleife ohne Fehler.

## Absichtlich endlos

Weil Werte erst auf Abruf entstehen, kann ein Generator eine Folge beschreiben, die nie endet. Die
Schleife unten bricht sich mit `break` selbst ab, und `islice` aus <DocLink doc="lib:itertools" /> nimmt
nur die ersten paar Werte (<DocLink doc="itertools.islice" />).

<PythonPanel code={examples.endless} />

Die Ausgabe ist `id-1`, `id-2`, `id-3` und dann `['id-1', 'id-2']`. Eine Liste aller Ids ließe sich nie
bauen, aber der Generator erzeugt nur die Ids, die verlangt werden. Jeder Aufruf von `ids()` startet einen
frischen Generator.

## Generatorausdrücke

Ein **Generatorausdruck** sieht aus wie eine List Comprehension mit runden Klammern: `(n * n for n in nums)`
(<DocLink doc="reference:generator-expressions" />). Er macht einen Generator statt einer Liste, es wird
also keine Liste der Quadrate im Speicher gehalten. Innerhalb eines Aufrufs können die zusätzlichen
Klammern entfallen: `sum(n * n for n in nums)`.

<PythonPanel code={examples.expression} />

Die Ausgabe ist `1`, `29`, `30` und `0`. Das erste `next` nimmt `1`; `sum` addiert dann den Rest
(`4 + 9 + 16 = 29`) und verbraucht den Generator, deshalb findet das letzte `sum(squares)` nichts und
ergibt `0`. Der Ausdruck im Aufruf macht einen eigenen, frischen Generator und ergibt `30`. Nimm eine
Liste, wenn du die Werte mehrmals brauchst; nimm einen Generatorausdruck, wenn du sie nur einmal
weiterreichst, etwa an <DocLink doc="sum" />.

<Predict code={examples.predict} output={'made\nstart\na\n'}>

Der Aufruf `letters()` führt keine Zeile des Rumpfs aus. Was gibt dieser Code in welcher Reihenfolge aus?

</Predict>

<TryThis>

- Hänge ans Ende des Predict-Codes ein zweites `print(next(g))`. Es gibt `middle` und dann `b` aus.
- Rufe im `countdown`-Beispiel `countdown(0)` auf und wende `list(...)` darauf an. Du bekommst `[]`: Die
  Schleife läuft nie, und nichts wird herausgegeben.

</TryThis>

## Häufige Fehler

- **Erwarten, dass der Rumpf beim Aufruf läuft.** `g = countdown(3)` führt nichts aus; der Code läuft, wenn
  `next` oder eine Schleife einen Wert verlangt.
- **Einen Generator zweimal benutzen.** Nach einem Durchlauf ist er leer. Erzeuge einen neuen, indem du die
  Generatorfunktion erneut aufrufst, oder behalte die Werte in einer Liste.
- **`return` statt `yield` nehmen, um mehrere Werte herauszugeben.** `return` beendet die Funktion sofort;
  `yield` gibt einen Wert heraus und pausiert.
- **Einen Generator ausgeben.** `print(g)` zeigt etwas wie `&lt;generator object countdown at 0x…&gt;`, nicht
  die Werte. Gehe mit einer Schleife darüber oder nutze `list(g)`.

**Merke:** Eine Funktion mit `yield` gibt einen Generator zurück, der nur auf Abruf läuft: `next` lässt ihn
bis zum nächsten `yield` laufen, das einen Wert herausgibt und ihn mit seinen lokalen Namen pausiert. Er ist
nach einem Durchlauf verbraucht und kann so lange oder endlose Folgen beschreiben, ohne eine Liste zu bauen.
