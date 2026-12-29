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

Mit einer Comprehension machst du schon aus einer Liste eine andere. Python hat dafür auch zwei
eingebaute Funktionen: <DocLink doc="map" /> **wendet eine Funktion auf jedes Element an**, und <DocLink doc="filter" /> **behält die Elemente, für die eine Funktion einen wahren Wert liefert**. Beide
bekommen zuerst die Funktion und dann die Elemente: `map(function, items)`. Du übergibst die Funktion
selbst, ohne Klammern hinter dem Namen, damit `map` sie für dich aufrufen kann. Die Anleitung <DocLink doc="howto:functional" /> erzählt mehr über diesen Stil.

## Speicher-Schritte

Hier ruft `map` für jede Temperatur `to_celsius` auf. `list(...)` drumherum sammelt die Ergebnisse.
Drücke → oder **Abspielen**.

<StepPlayer spec={specs.convert} trace={traces.traces.convert} />

Achte auf diese Schritte:

- `to_celsius` wird in Zeile 1 definiert und wartet nur. In deinem Code ruft sie niemand auf: Es gibt
  nirgends ein `to_celsius(...)` mit Klammern.
- `list(map(...))` macht die Aufrufe. Der Frame `to_celsius` erscheint dreimal, mit `f` gleich `50`,
  dann `68`, dann `86`, und jeder Aufruf gibt einen Wert zurück (`10`, `20`, `30`).
- Erst danach bekommt `celsius` seinen Namen: eine neue Liste `[10, 20, 30]`, und `temps` bleibt
  unverändert.

## Mit benannter Funktion oder Lambda

Jede Funktion geht: deine eigene, eine eingebaute wie `int` oder eine Methode, die du aus ihrem Typ
nimmst, etwa <DocLink doc="str.strip" />. `str.strip` ist die Funktion hinter `" ada ".strip()`, und du
kannst sie an `map` geben, um jeden String einer Liste zu bereinigen. Ein Lambda aus dem letzten Modul
geht auch.

<PythonPanel code={examples.named} />

Die Ausgabe ist `[4, 8, 15]` und `['ada', 'bob']`. Das erste `map` wendet <DocLink doc="int" /> auf jedes
Stück aus dem Ergebnis von <DocLink doc="str.split" /> an, du bekommst also Zahlen statt Text. `filter`
funktioniert genauso, mit einer Funktion, die wahr oder falsch antwortet:

<PythonPanel code={examples.warm} />

Das gibt `[25, 31]` aus: Nur die Temperaturen über 20 bleiben. Die Funktion wird für jedes Element
aufgerufen, und das Element selbst (nicht die Antwort der Funktion) kommt ins Ergebnis.

## Ein Iterator, keine Liste

`map(...)` und `filter(...)` liefern keine Liste. Sie liefern einen **Iterator**: ein Objekt, das auf
Nachfrage ein Element nach dem anderen herausgibt und jedes erst dann berechnet, wenn es gefragt wird
(<DocLink doc="glossary:iterator" />, <DocLink doc="types:iterator" />). Deshalb brauchte der
Speicher-Schritt-Lauf `list(...)`: Die Aufrufe geschahen, während `list` nach den Elementen fragte.
Gibst du ein `map`-Objekt mit `print` aus, siehst du nur etwas wie `<map object at 0x…>`; die Zahl ist
eine Speicheradresse, die sich von Lauf zu Lauf ändert.

Die Idee kennst du aus dem csv-Modul: <DocLink doc="next" /> fragt einen Iterator nach seinem nächsten
Element.

<PythonPanel code={examples.iterator} />

Die Ausgabe ist `1`, `2`, `[3]` und `[]`. Zwei Elemente hat `next` genommen, und `list` hat den Rest
gesammelt. Ein Iterator ist nach einem Durchgang **aufgebraucht**: Er geht nicht zurück, ein erneutes
Fragen liefert nichts. Brauchst du die Elemente zweimal, mache zuerst eine Liste und nimm diese.

<Predict code={examples.predict} output={'[2, 4, 6]\n[]\n'}>

Dasselbe `map`-Objekt wird zweimal in eine Liste verwandelt. Was geben die beiden Zeilen aus?

</Predict>

## Oder eine Comprehension?

Jedes `map` und `filter` lässt sich auch als List Comprehension schreiben, mit demselben Ergebnis:

<PythonPanel code={examples.comprehension} />

Die Ausgabe ist `[4, 8, 15]` und `[25, 31]`. Was du nimmst, ist meist Geschmack:

- `map(int, parts)` liest sich gut, wenn es schon eine **benannte Funktion** gibt: Der Name sagt, was
  passiert.
- Bräuchtest du ein **Lambda**, ist die Comprehension meist leichter zu lesen: `[t for t in temps if t > 20]`
  gegen `list(filter(lambda t: t > 20, temps))`.
- Eine Comprehension liefert sofort eine Liste. `map` und `filter` liefern einen Iterator, den du oft
  noch in `list(...)` packen musst.

Noch ein Kniff: `filter(None, items)` nimmt die Elemente selbst als ihren Test und wirft jedes
**falsy** Element weg, etwa `""`, `0` oder `None` (siehe <DocLink doc="types:truth" />).

<PythonPanel code={examples.truthy} />

Das gibt `['ada', 'bob']` aus: Die leeren Strings sind weg.

## any und all

Zwei weitere eingebaute Funktionen beantworten eine Ja-Nein-Frage über viele Elemente. <DocLink doc="any" />
ist `True`, wenn **mindestens ein** Element wahr ist, und <DocLink doc="all" /> ist `True`, wenn **jedes**
Element wahr ist. Mit `map` passen sie gut zusammen:

<PythonPanel code={examples.anyAll} />

Die Ausgabe ist `True`, `False`, `False`, `True`. In `["go", "42", "stop"]` besteht ein Wort nur aus
Ziffern (<DocLink doc="str.isdigit" />), aber nicht jedes. Bei **leerer** Eingabe ist `any([])` gleich
`False` (kein Element ist wahr) und `all([])` gleich `True` (kein Element ist falsch). Das Letzte
überrascht viele, folgt aber aus der Definition.

Sie **hören auf, sobald die Antwort feststeht**: `any` beim ersten wahren Element, `all` beim ersten
falschen. Wenn `map` sie füttert, wird der Rest nicht einmal berechnet:

<PythonPanel code={examples.shortCircuit} />

Die Funktion gibt `checking 3` aus, dann `checking 20`, und dann sagt `any` `True`. Die `7` wird nie
geprüft, weil ein wahres Element reichte.

<TryThis>

- Ändere im Beispiel `shortCircuit` `any` in `all`. Es gibt `checking 3` und `False` aus: Das erste
  Element ist schon falsch, also wird nichts weiter geprüft.
- Ändere in `warm` das `>` in `<` und sieh nach, welche Temperaturen bleiben.
- Packe `map(int, ["1", "2", "3"])` ohne `list` in `print(...)`. Was siehst du?

</TryThis>

## Häufige Fehler

- **Ein `map`- oder `filter`-Objekt ausgeben.** Du bekommst `<map object at 0x…>` statt der Elemente.
  Packe es in `list(...)`, um sie zu sehen.
- **Den Iterator zweimal benutzen.** Der zweite Durchgang ist leer, wie im Predict. Speichere das
  Ergebnis in einer Liste, wenn du es nochmal brauchst.
- **Die Funktion selbst aufrufen.** `map(to_celsius(), temps)` schlägt fehl mit
  `TypeError: to_celsius() missing 1 required positional argument: 'f'`. Übergib die Funktion ohne
  Klammern: `map(to_celsius, temps)`.
- **Über einen ungeteilten String mappen.** `map(int, "4 8")` geht Zeichen für Zeichen durch, und das
  Leerzeichen scheitert mit `ValueError: invalid literal for int() with base 10: ' '`. Nimm vorher
  `.split()`.

**Merke:** `map(function, items)` wendet eine Funktion auf jedes Element an, `filter(function, items)`
behält die Elemente, für die sie wahr ist; beide liefern einen Iterator für einen Durchgang, den du in
`list(...)` packst. Nimm sie mit einer benannten Funktion und eine Comprehension, wenn du ein Lambda
bräuchtest. `any` und `all` fragen, ob einige oder alle Elemente wahr sind, und hören auf, sobald die
Antwort klar ist.
