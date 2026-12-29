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

Die List Comprehension `[expr for x in items]` kennst du: Sie baut eine neue Liste. Dieselbe Idee
funktioniert für die anderen Sammlungen, und eine Comprehension kann etwas mehr, als du bisher
gesehen hast. Dieses Modul ergänzt Dict- und Set-Comprehensions, zeigt, wo eine Wahl zwischen zwei
Werten steht und wo ein Filter, und liest eine Comprehension mit zwei `for`-Teilen. Die Referenz ist
zu finden unter <DocLink doc="reference:comprehensions" />.

## Eine Dict-Comprehension

Geschweifte Klammern und ein Paar `key: value` vor dem `for` ergeben eine
**Dict-Comprehension**: Sie baut ein neues Dictionary. Hier wird jeder Preis um 1 gesenkt, und `.items()` liefert jeden Namen
zusammen mit seinem Preis:

<PythonPanel code={examples.sale} />

Die erste ausgegebene Zeile ist `{'tea': 3, 'coffee': 5, 'cake': 4}`, die zweite das unveränderte
`prices`, `{'tea': 4, 'coffee': 6, 'cake': 5}`. Eine Comprehension baut etwas Neues und lässt ihre
Quelle in Ruhe. Geh es Schritt für Schritt durch: → oder **Abspielen**.

<StepPlayer spec={specs.sale} trace={traces.traces.sale} />

Achte auf diese Schritte:

- `prices` zeigt auf ein Dict mit drei Einträgen.
- Die Comprehension läuft innerhalb von Zeile 2: Der Player bleibt vier Schritte lang auf dieser Zeile, und
  `sale` gibt es noch nicht. Vom Dict, das gerade entsteht, ist nichts zu sehen.
- In einem Schritt erscheint `sale` und zeigt auf ein **zweites** Dict mit den neuen Werten.
  `prices` zeigt weiter auf das erste, unverändert.

Jedes iterierbare Objekt taugt als Quelle. `{name: len(name) for name in names}` mit
`names = ["Ada", "Grace", "Linus"]` ergibt `{'Ada': 3, 'Grace': 5, 'Linus': 5}`:

<PythonPanel code={examples.lengths} />

Entsteht in zwei Runden derselbe Schlüssel, gewinnt der spätere Wert, wie bei jeder Dict-Zuweisung.

## Eine Set-Comprehension

Geschweifte Klammern mit **einem einzigen** Ausdruck, ohne Doppelpunkt, bauen eine
**Set-Comprehension**: ein Set der Ergebnisse, in dem jedes Duplikat fehlt. Ein Set hat keine
verlässliche Reihenfolge, darum gibt das Beispiel `sorted(...)` davon aus:

<PythonPanel code={examples.letters} />

Die erste Zeile ist `['apple', 'avocado', 'banana']`: fünf Wörter, aber `Apple` und `apple` werden
zum selben kleingeschriebenen String, ebenso `Banana` und `banana`. Die zweite Zeile ist
`['a', 'b']`, die verschiedenen Anfangsbuchstaben. Die letzte Zeile zeigt eine Falle: `{}` allein ist
ein leeres **Dict**, kein Set (`<class 'dict'> <class 'set'>`). Ein leeres Set schreibst du
`set()`. Siehe <DocLink doc="set" /> und <DocLink doc="dict" />.

## Eine Wahl pro Element oder ein Filter

Zwei verschiedene Dinge sehen ähnlich aus. Beide benutzen `if`, stehen aber an verschiedenen Stellen
und tun Verschiedenes. Das hier ist ein **bedingter Ausdruck**, `a if condition else b` (siehe
auch <DocLink doc="reference:conditional" />): Er ist **ein Wert**, nämlich `a` oder `b`. Vor dem `for`
verändert er jedes Element, und das Ergebnis hat so viele Elemente wie die Quelle. Ein `if` am
**Ende** ist ein Filter: Es entscheidet, ob ein Element überhaupt mitmacht, und das Ergebnis kann
kürzer sein.

<PythonPanel code={examples.labels} />

Die erste Liste ist `['odd', 'even', 'odd', 'even', 'odd']`, fünf Elemente für fünf Zahlen. Die
zweite ist `[2, 4]`. Der Filter hat **kein `else`**: Ein Element, das den Test nicht besteht, fehlt
einfach.

<Predict code={examples.predictLabels} output={'[0, 80, 50]\n[80, 50]\n'}>

Beide Zeilen benutzen dieselben Zahlen und denselben Test, an verschiedener Stelle. Was geben die
beiden Zeilen aus?

</Predict>

## Zwei `for`-Teile

Eine Comprehension darf ein zweites `for` haben. Die Teile werden in derselben Reihenfolge gelesen
wie die verschachtelten Schleifen, die du schreiben würdest, die äußere zuerst:

<PythonPanel code={examples.flatten} />

Beide Zeilen geben `[1, 2, 3, 4, 5, 6]` aus: Die Liste von Listen wird zu einer Liste
**abgeflacht**. In `[x for row in grid for x in row]` ist `for row in grid` die äußere und
`for x in row` die innere Schleife; was gesammelt wird, steht wie bisher vorn. Auch
das Kapitel <DocLink doc="tutorial:nested-list-comprehensions" /> beschreibt das. Bei mehr als zwei Ebenen oder
einer Bedingung pro Ebene liest sich eine normale Schleife besser.

## Was innen bleibt

Die Schleifenvariable einer Comprehension gibt es nur in ihr. Danach ist sie weg, darum gibt dieses
Programm die Liste aus und bricht dann mit einem Fehler ab:

<PythonPanel code={examples.inside} />

Die Ausgabe ist `[2, 4, 6]`, danach `NameError: name 'n' is not defined`
(<DocLink doc="NameError" />). Eine `for`-Schleife dagegen lässt ihre Variable zurück.

<TryThis>

- Ändere im Programm `sale` `price - 1` zu `price * 2`. Das neue Dict ist
  `{'tea': 8, 'coffee': 12, 'cake': 10}`.
- Hänge `if price > 4` ans Ende der Dict-Comprehension. Nur `coffee` und `cake` bleiben.
- Ersetze im Programm `letters` `sorted({...})` durch `len({...})` für die kleingeschriebenen
  Wörter. Es gibt `3` aus.

</TryThis>

## Ein Ausblick

Setzt du dieselbe Comprehension ohne eckige Klammern in einen Aufruf, bekommst du einen
**Generator-Ausdruck** (<DocLink doc="glossary:generator-expression" />):

<PythonPanel code={examples.genexp} />

Das gibt `55` aus, die Summe der Quadrate (<DocLink doc="sum" />). `sum` bekommt die Quadrate eins
nach dem anderen, und dazwischen entsteht keine Liste. Wie das geht, erklärt das Modul über
Generatoren.

## Typische Fehler

- **`{}` für ein leeres Set.** Das ergibt ein leeres Dict. Schreib `set()`.
- **Den Filter nach vorn setzen.** `[n if n % 2 == 0 for n in nums]` ist ein Syntaxfehler:
  `expected 'else' after 'if' expression`. Eine Wahl braucht ein `else`; ein Filter steht am Ende
  ohne eines.
- **Die Schleifenvariable danach erwarten.** Außerhalb der Comprehension gibt es sie nicht, wie der
  `NameError` zeigte.
- **Die `for`-Teile vertauschen.** Schreib sie in der Reihenfolge der verschachtelten Schleifen:
  äußere zuerst.
- **Zu viel hineinpacken.** Drei Ebenen oder mehrere Bedingungen liest man als Schleife leichter.

**Merke:** `{k: v for ...}` baut ein Dict, `{expr for ...}` ein Set. `a if c else b` vor dem `for`
verändert jedes Element; `if c` am Ende filtert. Mehrere `for`-Teile lesen sich wie verschachtelte
Schleifen, und die Schleifenvariable bleibt innen.
