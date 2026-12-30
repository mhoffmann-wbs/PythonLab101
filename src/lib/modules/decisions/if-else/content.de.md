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

Ein Vergleich ergibt `True` oder `False`. Eine **if-Anweisung** nutzt diese Antwort zum Auswählen: Sie
führt einige Zeilen nur aus, wenn die Antwort `True` ist. Der Teil zwischen `if` und dem Doppelpunkt
ist die **Bedingung**. Die Zeilen, die zum `if` gehören, bilden seinen **Block**.

<PythonPanel code={examples.stock} />

Lies das Programm so: Wenn `stock > 0` wahr ist, gib `In stock` aus, sonst (`else`) `Sold out`. Danach,
in beiden Fällen, gib `Thank you` aus. Das Python-Tutorial führt es ein
als <DocLink doc="tutorial:if" />.

## Welche Zeile als Nächstes läuft

In der Schritt-Ansicht ist `stock` gleich `0`, die Bedingung also `False`. Beobachte die ▶-Marke: Sie
verlässt Zeile 2 und **überspringt** Zeile 3. Der Block des `if` läuft nicht. Sie landet im
`else`-Block, in Zeile 5. Die Zeile `else:` selbst ist nie ein Schritt: Sie markiert nur, wo der andere
Block beginnt. Drück → oder **Abspielen**.

<StepPlayer spec={specs.stock} trace={traces.traces.stock} />

Genau einer der beiden Blöcke läuft, nie beide und nie keiner. Zeile 6 gehört zu keinem Block und läuft
deshalb jedes Mal. Ein `if` ohne `else` ist ebenso erlaubt: Ist die Bedingung `False`, macht Python
einfach hinter dem Block weiter.

## Doppelpunkt und Einrückung

Zwei Details sorgen dafür, dass das funktioniert:

- Die `if`-Zeile endet mit einem **Doppelpunkt** `:`. Er sagt: Jetzt folgt ein Block.
- Der Block ist **eingerückt**: Seine Zeilen beginnen weiter rechts als das `if`. Alle Zeilen mit
  gleicher Einrückung bilden einen Block, und der Block endet dort, wo die Einrückung endet. Der
  Python-Styleguide PEP 8 verlangt **vier Leerzeichen** pro Ebene; im Feld oben fügt die Tab-Taste sie
  ein.

Andere Sprachen markieren Blöcke mit geschweiften Klammern. Python nutzt die Einrückung selbst, also
verändert deine Einrückung, was das Programm tut. Die Regeln stehen
in <DocLink doc="reference:indentation" />.

<Predict code={examples.predict} output={'Not tea\nEnjoy\n'}>

Denk daran, dass beim Vergleichen von Strings die Schreibweise zählt. Was geben die Zeilen aus?

</Predict>

<TryThis>

- Ändere im ersten Feld `stock = 0` in `stock = 5` und führ es erneut aus. Welche Zeile wird jetzt
  übersprungen?
- Rück `print("Thank you")` um vier Leerzeichen ein und führ es aus. Es gehört jetzt zum
  `else`-Block, also verschwindet der Dank bei `stock = 5`.

</TryThis>

## Eine Wahl in einer Zeile

Oft machen beide Blöcke dasselbe mit einem anderen Wert: Sie geben den einen oder den anderen Text
aus, oder sie geben einem Namen den einen oder den anderen Wert. Dafür hat Python eine Kurzform, die
in eine Zeile passt, den **bedingten Ausdruck** (conditional expression) `a if condition else b`. Er
ist keine Anweisung mit Blöcken, sondern **ein Wert**: `a`, wenn die Bedingung `True` ist, sonst `b`.

<PythonPanel code={examples.oneLine} />

Zeile 2 liest sich fast wie Englisch: `label` ist `"In stock"`, wenn (`if`) `stock > 0`, sonst
(`else`) `"Sold out"`. Mit `stock = 0` gibt sie `Sold out` aus, genau wie das erste Feld. Die
Einzelheiten stehen in <DocLink doc="reference:conditional" />.

Nimm die Kurzform, um einen **Wert** zu wählen. Wenn ein Zweig mehrere Dinge tun muss, ist die
`if`-Anweisung mit ihren Blöcken leichter zu lesen.

<TryThis>

- Ändere `stock = 0` in `stock = 5`. Jetzt gibt das Programm `In stock` aus.
- Lass den Namen `label` weg und wähle direkt im `print`:
  `print("In stock" if stock > 0 else "Sold out")`. Die Ausgabe ist dieselbe.

</TryThis>

## Typische Fehler

Jeder dieser Fehler stoppt das Programm, bevor irgendeine Zeile läuft, mit einer Meldung, die sagt,
was fehlt. Führ das Feld aus für den ersten und ändere den Code für die anderen.

- **Ein Block ohne Einrückung.** Steht `print` auf derselben Ebene wie `if`, ist der Block leer. Python
  bricht mit `IndentationError: expected an indented block after 'if' statement on line 2` ab (die
  Zeilennummer ist die Zeile des `if`).
- **Ein fehlender Doppelpunkt.** `if stock > 0` ohne Doppelpunkt bricht mit `SyntaxError: expected ':'`
  ab.
- **`=` statt `==`.** `if stock = 0:` bricht mit
  `SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?` ab. Die Bedingung muss
  eine Frage sein, also braucht sie `==`.
- **Eine Wahl in einer Zeile ohne `else`.** `label = "In stock" if stock > 0` bricht mit
  `SyntaxError: expected 'else' after 'if' expression` ab: Der Ausdruck braucht in beiden Fällen einen
  Wert.

<PythonPanel code={examples.noIndent} />

**Merke:** `if Bedingung:` führt seinen eingerückten Block nur aus, wenn die Bedingung `True` ist;
`else:` führt seinen Block sonst aus. Beide Zeilen enden mit einem Doppelpunkt, und die Einrückung
(vier Leerzeichen) entscheidet, welche Zeilen zum Block gehören. Um zwischen zwei Werten zu wählen,
schafft `a if condition else b` das in einer Zeile.
