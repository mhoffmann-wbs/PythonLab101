<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Manchmal weißt du nicht, wie viele Argumente ein Aufruf bringt: `print` nimmt beliebig viele Werte.
Zwei besondere Parameter lassen auch deine eigenen Funktionen das tun.

- Ein Parameter mit einem Stern, `*items`, sammelt alle **zusätzlichen Positionsargumente** in
  einem **Tupel**: einer geordneten, unveränderlichen Gruppe von Werten.
- Ein Parameter mit zwei Sternen, `**options`, sammelt alle **zusätzlichen Schlüsselwortargumente**
  in einem **Dict**: einer Sammlung von `name: value`-Paaren.

<PythonPanel code={examples.order} />

Der erste Aufruf gibt `Ana ('tea', 'cake') {'table': 4, 'paid': True}` aus: `"Ana"` passt zu
`customer`, die zwei weiteren Werte landen im Tupel `items`, und die Schlüsselwörter `table` und
`paid` landen im Dict `options`. Ohne Extras, wie bei `order("Ana")`, bekommst du ein leeres Tupel
und ein leeres Dict: `Ana () {}`.

Dieselben Sterne funktionieren in einem **Aufruf** andersherum: `*picked` **entpackt** eine Liste
in einzelne Positionsargumente, und `**extras` entpackt ein Dict in Schlüsselwortargumente. Der
letzte Aufruf ist also dasselbe wie `order("Ben", "soup", "bread", table=2)` und gibt
`Ben ('soup', 'bread') {'table': 2}` aus. Die Einzelheiten stehen
in <DocLink doc="tutorial:arbitrary-args" /> und <DocLink doc="tutorial:unpacking-args" />.

<Predict code={examples.predict} output={'2 1\n'}>

`count` bekommt `1`, `2` und `x=3`. Was geben die Längen von `args` und `kwargs` aus?

</Predict>

<TryThis>

- Füge `order("Cy", "pie", "tea", "milk")` hinzu und zähl die Elemente in der Ausgabe.
- Ruf `order(table=1)` auf. Welcher Parameter fehlt?

</TryThis>

## Typische Fehler

- **Denken, die Namen wären wichtig.** `args` und `kwargs` sind nur eine Gewohnheit; die Sterne
  leisten die Arbeit.
- **Vergessen, dass die gesammelten Werte ein Tupel oder ein Dict sind.** Du liest sie wie jedes
  Tupel oder Dict, du rufst sie nicht auf.
- **Den Pflichtparameter weglassen.** `order()` bricht mit
  `TypeError: order() missing 1 required positional argument: 'customer'` ab.

**Merke:** `*name` in einem `def` sammelt zusätzliche Positionsargumente in einem Tupel, `**name`
zusätzliche Schlüsselwortargumente in einem Dict. In einem Aufruf entpackt `*` eine Folge und `**`
ein Dict zu Argumenten.
