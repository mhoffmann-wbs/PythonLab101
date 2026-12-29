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

Eine Funktion ist ein Objekt, also kann ein `def` **innerhalb** einer anderen Funktion stehen. Eine
solche **verschachtelte Funktion** kann die Namen der umgebenden Funktion lesen
(<DocLink doc="glossary:nested-scope" />), und die äußere Funktion kann sie wie jeden anderen Wert
mit `return` zurückgeben. Dann stellt sich eine Frage: Der äußere Aufruf endet und sein Frame ist
weg, wo leben die äußeren Namen jetzt?

## Schritt für Schritt durch den Speicher

`make_counter` legt eine Variable `count` an, definiert innen `step` und gibt `step` zurück. Drück →
oder **Play**.

<StepPlayer spec={specs.counter} trace={traces.traces.counter} />

Achte auf diese Schritte:

- Während des Aufrufs von `make_counter` erzeugt `def step` ein Funktionsobjekt. Weil `step`
  `count` benutzt, lässt Python `count` nicht nur im Frame, sondern legt es in einer **Zelle** ab,
  einem kleinen Kästchen, das den Wert hält. Die Funktion behält einen Verweis auf diese Zelle. Im
  Bild steht die Zelle unter der Funktion, im Teil **Closure**.
- Nach `return step` ist der Frame von `make_counter` weg, aber `tick` zeigt auf die Funktion, und
  die Funktion zeigt weiter auf die Zelle mit `0`. Eine Funktion samt den Zellen, die sie behält,
  heißt **Closure** (die behaltene Variable ist eine <DocLink doc="glossary:closure-variable" />).
- Das erste `tick()` führt `count += 1` aus. Die Zelle hält nun `1` und bleibt nach dem Aufruf bei
  `1`. Der zweite Aufruf macht `2` daraus. Die Ausgabe ist `1` und dann `2`.

## nonlocal: einen äußeren Namen zuweisen

`nonlocal count` sagt: `count` ist das aus der umgebenden Funktion, kein neues lokales
(<DocLink doc="reference:nonlocal" />). Es funktioniert wie `global` aus dem Modul über den
Gültigkeitsbereich, nur eine Ebene weiter außen. Ohne es weist `count += 1` zu, also ist `count` lokal in `step` und hat
noch keinen Wert:

<PythonPanel code={examples.nolocal} />

Das endet mit
`UnboundLocalError: cannot access local variable 'count' where it is not associated with a value`
(<DocLink doc="UnboundLocalError" />). Einen äußeren Namen lesen braucht kein `nonlocal`; nur das
Zuweisen.

## Eine Fabrik mit Parameter

Jeder Aufruf der äußeren Funktion legt **neue** Zellen an, also hat jede zurückgegebene Funktion
ihre eigenen. Hier ist `factor` ein Parameter, der ebenfalls in einer Zelle liegt:

<PythonPanel code={examples.multiplier} />

`double` behält `factor = 2` und `triple` behält `factor = 3`, die Ausgabe ist also `10 15`.

<Predict code={examples.predict} output={'3 1\n'}>

`a` und `b` stammen aus zwei getrennten Aufrufen von `make_counter`. `a` wird insgesamt dreimal
aufgerufen. Was gibt die letzte Zeile aus?

</Predict>

<TryThis>

- Hänge im ersten Beispiel `half = make_multiplier(0.5)` und `print(half(9))` an. Es gibt `4.5`
  aus.
- Füge dem kaputten Zähler `nonlocal` hinzu und ruf `tick()` zweimal auf. Der zweite Aufruf gibt `2`
  zurück.

</TryThis>

## Typische Fehler

- **`return step()` statt `return step` schreiben.** Mit den Klammern läuft die innere Funktion
  sofort, und du gibst ihr Ergebnis zurück. Ohne sie gibst du die Funktion selbst zurück.
- **`nonlocal` vergessen.** Das Zuweisen an den äußeren Namen ergibt den `UnboundLocalError` von
  oben.
- **Funktionen in einer Schleife erzeugen.** Eine Closure behält die **Variable**, nicht ihren Wert
  von damals. Nach der Schleife ist `i` für alle `2`, also ergibt `[lambda: i for i in range(3)]`,
  einzeln aufgerufen, `[2, 2, 2]`. Ein Standardwert wird beim Erzeugen der Funktion gespeichert,
  daher ergibt `lambda i=i: i` `[0, 1, 2]`.

**Merke:** Eine in einer anderen definierte Funktion behält die äußeren Variablen, die sie nutzt, in
Zellen und kann sie nach dem Ende des äußeren Aufrufs weiter benutzen; jeder Aufruf der äußeren
Funktion legt neue Zellen an, und zum Zuweisen braucht es `nonlocal`.
