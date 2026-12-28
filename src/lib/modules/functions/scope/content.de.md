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

Jeder Aufruf hat einen eigenen Frame, und jeder Frame hat eigene Namen. Der Teil eines Programms,
in dem ein Name benutzt werden kann, ist sein **Gültigkeitsbereich** (englisch **scope**). Ein Name,
der in einer Funktion durch Zuweisung entsteht, ist **lokal**: Er gehört zum Frame dieses Aufrufs
und ist weg, wenn der Aufruf endet. Ein Name, der außerhalb aller Funktionen entsteht, ist
**global**; er lebt im Kasten **Global**. Das ganze Bild zeigt <DocLink doc="tutorial:scopes" />.

## Schritt für Schritt durch den Speicher

Hier bekommen der Kasten Global und der Frame von `double` beide einen Namen `total`. Drück → oder
**Abspielen**.

<StepPlayer spec={specs.shadow} trace={traces.traces.shadow} />

Achte auf diese Schritte:

- `total = 10` legt ein globales `total` an.
- Im Aufruf weist `total = number * 2` zu, also legt Python im Frame `double` ein **neues lokales**
  `total` an. Es hat den Wert `8`. Das globale `total` ist ein anderer Name in einem anderen Kasten
  und behält `10`.
- Nach dem Return sind der Frame und sein `total` weg. Das letzte `print` zeigt `8 10`: Der lokale
  Name hat den globalen für die Dauer des Aufrufs **verdeckt** und draußen nichts verändert.

## Ein Globales lesen

Lesen ist etwas anderes als Zuweisen: Wenn eine Funktion einen Namen nur **benutzt** und keine
lokale Version davon hat, sucht Python im Kasten Global.

<PythonPanel code={examples.rate} />

Die Ausgabe ist `60.0`: `with_tax` liest das globale `tax_rate`. Das geht für Werte, die sich nicht
ändern; was eine Funktion braucht, als Parameter zu übergeben, macht sie aber leichter
verständlich und testbar.

<Predict code={examples.predict} output={'5\n'}>

`change` weist `count = 99` zu. Was gibt die letzte Zeile aus?

</Predict>

## Ein Globales zuweisen: UnboundLocalError

Weist eine Funktion irgendwo in ihrem Rumpf einem Namen zu, ist dieser Name in der **ganzen**
Funktion lokal, auch in Zeilen über der Zuweisung. `visits = visits + 1` versucht also, ein lokales
`visits` zu lesen, das noch keinen Wert hat. Führ es aus:

<PythonPanel code={examples.counter} />

Der Fehler endet mit
`UnboundLocalError: cannot access local variable 'visits' where it is not associated with a value`.
Die Anweisung `global visits` als erste Zeile der Funktion sagt: Dieser Name ist der globale.
Dann ändert die Zuweisung den Kasten Global (<DocLink doc="reference:global" />). Nimm wo möglich
lieber einen Parameter und `return`: `visits = visit(visits)` zeigt im Code, was sich ändert.

<TryThis>

- Füge `global visits` als erste Zeile in `visit()` ein und führe es aus. Es gibt `1` aus.
- Schreib `visit` um zu `def visit(count): return count + 1` und ruf `visits = visit(visits)` auf.

</TryThis>

## Typische Fehler

- **Einem Globalen ohne `global` zuweisen.** Python legt ein neues Lokales an, und das Globale
  bleibt, wie es war, wie in der Schritt-Ansicht.
- **Denselben Namen lesen und zuweisen.** Das ergibt den `UnboundLocalError` von oben.
- **Einen lokalen Namen draußen benutzen.** Nach einem Aufruf ist ein in der Funktion angelegtes
  `x` weg: `NameError: name 'x' is not defined`.

**Merke:** Ein in einer Funktion zugewiesener Name ist lokal im Frame dieses Aufrufs und verdeckt
ein Globales gleichen Namens. Ein Globales lesen geht; es zuzuweisen braucht `global`, aber
Parameter und `return` sind der klarere Weg.
