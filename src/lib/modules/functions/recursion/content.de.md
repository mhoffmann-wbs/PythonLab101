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

Eine Funktion darf jede Funktion aufrufen, auch sich selbst. Das ist **Rekursion**. Sie passt zu
Problemen, die eine kleinere Kopie ihrer selbst enthalten: Die Fakultät von 4, geschrieben `4!`, ist
`4 * 3 * 2 * 1`, also `4` mal die Fakultät von 3.

Jede rekursive Funktion braucht einen **Basisfall**: eine Eingabe, bei der sie direkt antwortet,
ohne weiteren Aufruf. Ohne ihn würde sie sich endlos selbst aufrufen.

## Schritt für Schritt durch den Speicher

Jeder Aufruf bekommt einen eigenen Frame, und die Frames stapeln sich: der **Aufrufstapel**
(englisch **call stack**). Drück → oder **Abspielen** und sieh zu, wie der Stapel aus
`factorial`-Frames wächst und schrumpft.

<StepPlayer spec={specs.factorial} trace={traces.traces.factorial} />

Achte auf diese Schritte:

- `factorial(4)` legt einen Frame an, in dem `n` auf `4` zeigt. Bei `factorial(n - 1)` muss er auf
  die Antwort warten, also kommt ein neuer Frame mit `n = 3`
  auf den Stapel (die Schritt-Ansicht zeichnet ihn unter die anderen). Dann `n = 2`, dann
  `n = 1`. Vier Frames mit vier verschiedenen `n`.
- Bei `n = 1` greift der Basisfall: `return 1`. Dieser Frame verschwindet, und die Antwort `1` geht
  an den Frame darunter.
- Jetzt kann jeder wartende Frame fertig werden: `2 * 1` ist `2`, `3 * 2` ist `6`, `4 * 6` ist `24`.
  Jedes Return entfernt den obersten Frame, bis nur noch Global übrig ist. `print` zeigt `24`.

<Predict code={examples.predict} output={'6\n'}>

`total(n)` addiert `n + (n - 1) + … + 1`. Was ergibt `total(3)`?

</Predict>

## Herunterzählen

Ein rekursiver Aufruf verändert die Eingabe meist in Richtung Basisfall. Hier wird `n` jedes Mal
um eins kleiner und stoppt bei `0`.

<PythonPanel code={examples.countdown} />

Die Ausgabe ist `3`, `2`, `1`, `Liftoff!`. Jeder Aufruf gibt aus und ruft sich dann mit `n - 1`
auf.

<TryThis>

- Ruf `countdown(5)` auf.
- Drück in der Schritt-Ansicht auf **Code bearbeiten** und ändere `factorial(4)` in
  `factorial(5)`. Wie viele Frames liegen an der tiefsten Stelle auf dem Stapel?

</TryThis>

## Typische Fehler

- **Kein Basisfall, oder einer, der nie erreicht wird.** Die Frames stapeln sich, bis Python
  aufgibt und mit einem `RecursionError` abbricht (<DocLink doc="RecursionError" />). Führ es
  aus: Python zeigt die wiederholte Zeile einmal, mit einem Hinweis auf die Wiederholungen, und die
  letzte Zeile lautet `RecursionError: maximum recursion depth exceeded`. Die Grenze liegt bei etwa
  tausend verschachtelten Aufrufen.
- **Sich nicht dem Basisfall nähern.** `factorial(n)`, das `factorial(n)` aufruft, endet nie.

<PythonPanel code={examples.forever} />

Viele Aufgaben, die rekursiv aussehen, lassen sich auch mit einer Schleife schreiben, oft einfacher.
Rekursion glänzt bei verschachtelten Daten, die spätere Kapitel berühren.

**Merke:** Eine rekursive Funktion ruft sich für ein kleineres Problem selbst auf und braucht einen
Basisfall, der ohne weiteren Aufruf zurückgibt. Jeder Aufruf ist ein Frame auf dem Aufrufstapel; er
wächst mit jedem Aufruf, schrumpft mit jedem Return, und ein fehlender Basisfall endet im
`RecursionError`.
