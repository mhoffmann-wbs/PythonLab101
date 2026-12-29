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

In Python ist eine Funktion ein Objekt, genau wie eine Zahl oder eine Liste. Du kannst sie einer anderen Funktion als Argument geben, und die andere Funktion entscheidet, wann sie sie aufruft. Das hast du mit `sorted(words, key=len)` schon getan. Dieses Modul erklärt, was dabei wirklich passiert, und zeigt, wie du eine ganz kleine Funktion genau dort schreibst, wo du sie brauchst.

## Eine Funktion als Wert

Sieh dir die beiden Schreibweisen der Option `key` an:

- `key=len` nennt die Funktion `len` und gibt sie weiter, **ohne sie aufzurufen**. Es gibt keine Klammern.
- `key=len()` würde `len` sofort aufrufen, ohne etwas zum Messen.

`sorted` ruft die übergebene Funktion dann für jedes Element einmal auf und sortiert die Elemente nach den Ergebnissen. Eine so benutzte Funktion heißt **Schlüsselfunktion** (englisch **key function**; siehe <DocLink doc="glossary:key-function" /> und <DocLink doc="howto:sorting-key" />). Die Methode `str.lower` ist eine weitere: Sie macht aus einem Wort Kleinbuchstaben, sodass die Wörter ohne Rücksicht auf Großbuchstaben verglichen werden.

<PythonPanel code={examples.passing} />

Die drei Zeilen sind `['Fig', 'apple', 'kiwi', 'pear']` (Großbuchstaben zuerst), `['Fig', 'pear', 'kiwi', 'apple']` (nach Länge; Wörter gleicher Länge behalten ihre alte Reihenfolge) und `['apple', 'Fig', 'kiwi', 'pear']` (nach dem Wort in Kleinbuchstaben, also steht `"apple"` vor `"Fig"`). Die Liste `words` selbst ändert sich nicht. Die Funktionen sind beschrieben in <DocLink doc="sorted" />, <DocLink doc="len" /> und <DocLink doc="str.lower" />.

Führ dieses aus:

<PythonPanel code={examples.brackets} />

`len()` wird sofort und ohne Argument aufgerufen und scheitert mit `TypeError: len() takes exactly one argument (0 given)`. Schuld sind die Klammern: Sie bedeuten "ruf es jetzt auf". Lass sie weg, um die Funktion selbst zu übergeben.

## lambda: eine Funktion ohne Namen

Manchmal gibt es den gewünschten Schlüssel nicht als fertige Funktion, zum Beispiel "das zweite Element jedes Tupels". Du könntest dafür ein `def` schreiben, aber für eine einzige Verwendung ist das viel Aufwand. Ein **lambda** ist eine kleine Funktion, geschrieben als ein einziger Ausdruck (<DocLink doc="glossary:lambda" />), zum Beispiel `lambda pair: pair[1]`.

Nach dem Wort `lambda` stehen die Parameter, dann ein Doppelpunkt, dann **ein Ausdruck**. Sein Wert ist das, was die Funktion zurückgibt. Es gibt kein `return` und keinen Platz für Anweisungen wie Zuweisungen oder `if`-Blöcke. Das Ergebnis ist dieselbe Art Objekt wie eine mit `def` gemachte Funktion; es hat nur keinen eigenen Namen (<DocLink doc="tutorial:lambda" />, <DocLink doc="reference:lambda" />).

## Schritt für Schritt durch den Speicher

Drück → oder **Abspielen**. Achte auf die Frames, die innerhalb der einen Zeile `sorted(...)` erscheinen und wieder verschwinden.

<StepPlayer spec={specs.key} trace={traces.traces.key} />

- `sorted` ruft das Lambda **einmal pro Element** auf, also gibt es drei Aufrufe. Jeder Aufruf bekommt einen eigenen Frame namens `<lambda>` mit dem Parameter `pair`.
- Der erste Aufruf bekommt `("pear", 3)` und gibt `3` zurück, der zweite `("fig", 1)` und gibt `1` zurück, der dritte `("kiwi", 2)` und gibt `2` zurück. Nach jedem Return verschwindet der Frame.
- Jetzt hat `sorted` die Schlüssel `3`, `1`, `2`. Es ordnet die Elemente in der Reihenfolge ihrer Schlüssel, also steht `("fig", 1)` vorn. Die Elemente selbst landen in `by_count`; die Schlüssel werden weggeworfen.

## Typische Anwendungen

<PythonPanel code={examples.pairs} />

Die erste Zeile sortiert nach der Anzahl und gibt `[('fig', 1), ('kiwi', 2), ('pear', 3)]` aus. Mit `reverse=True` lautet die letzte Zeile `[('pear', 3), ('kiwi', 2), ('fig', 1)]`. Die `.items()` eines Dicts liefern solche Paare, so sortierst du ein Dict nach seinen Werten. Auch `max` und `min` nehmen ein `key` und wählen das Element mit dem größten oder kleinsten Schlüssel (<DocLink doc="max" />, <DocLink doc="min" />). Ein Schlüssel darf auch ein Tupel sein, etwa `(city, name)`: Python vergleicht die ersten Teile und schaut den zweiten Teil nur an, wenn die ersten gleich sind.

<PythonPanel code={examples.dicts} />

Die Ausgabe ist `[('Ben', 30), ('Cy', 21), ('Ana', 12)]` (höchste Punktzahl zuerst), dann `Finn` (der Älteste), dann `Eli` (der Jüngste; `Gia` ist gleich alt, und `min` gibt das erste von gleichen Elementen zurück) und schließlich `['Eli', 'Dana', 'Finn', 'Gia']`: Bern vor Oslo, und innerhalb von Oslo nach Namen geordnet. Zum Sortieren von Listen siehe auch <DocLink doc="howto:sorting" />, zu `list.sort` <DocLink doc="types:list" />.

<Predict code={examples.predict} output={"['Bo', 'Cy', 'Ada']\nCy\n"}>

Die erste Zeile sortiert die Namen nach Länge, die zweite wählt den Namen, dessen **letzter Buchstabe** am größten ist. Was geben die beiden Zeilen aus?

</Predict>

Die Namen `Bo` und `Cy` haben beide die Länge 2 und behalten ihre Reihenfolge, `Ada` ist länger. Die letzten Buchstaben sind `o`, `a`, `y`, und `y` ist der größte, also gibt `max` `Cy` zurück.

<TryThis>

- Schreib über der Liste mit `def` eine Funktion `second(pair)`, die `pair[1]` zurückgibt, und nimm `key=second` statt des Lambdas. Das Ergebnis ist dasselbe: Ein Lambda ist eine auf der Stelle gemachte Funktion.
- Gib `type(second)` und `type(lambda pair: pair[1])` aus. Beide zeigen `<class 'function'>`, denselben Typ.

</TryThis>

## Wann stattdessen def

PEP 8, Pythons Stilrichtlinie, sagt: Speichere kein Lambda unter einem Namen (wie in `double = lambda x: x * 2`). Verdient eine Funktion einen Namen, schreib ein `def`: Ihr Name erscheint in Fehlermeldungen, und sie darf mehrere Zeilen lang sein. Ein Lambda gehört **direkt an die Stelle** als Argument, wo es einmal gebraucht wird. Wird es lang oder schwer lesbar, nimm ein `def` und übergib den Namen.

## Typische Fehler

- **Klammern hinter der Funktion bei `key=`.** `key=len()` ruft die Funktion sofort auf und scheitert mit einem `TypeError` (<DocLink doc="TypeError" />). Schreib `key=len`.
- **`return` oder eine Anweisung in einem Lambda.** Schreib nur den Ausdruck: `lambda pair: pair[1]`, nicht `lambda pair: return pair[1]` (ein `SyntaxError`).
- **Erwarten, dass `sorted` die Liste ändert.** Es gibt eine neue zurück. `max` und `min` geben ein Element zurück, nicht seinen Schlüssel.

**Merke:** Eine Funktion ist ein Objekt, das du ohne Aufruf übergeben kannst. `lambda params: ausdruck` macht eine kleine namenlose Funktion; `sorted`, `max` und `min` rufen sie über `key=` einmal pro Element auf und vergleichen die Ergebnisse. Einen Namen bekommt eine Funktion mit `def`, nie durch die Zuweisung eines Lambdas.
