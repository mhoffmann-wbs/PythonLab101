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

Manchmal interessiert nur, ob ein Wert da ist, nicht wo. Wer steht auf der Gästeliste? Welche
Zahlen wurden gezogen? Eine **Menge** (englisch **set**) hält jeden Wert **einmal**, ohne
Reihenfolge und ohne Index: Es gibt kein "erstes Element", und `guests[0]` gibt es nicht. Du
schreibst sie mit geschweiften Klammern, `{1, 2, 3}`; beschrieben ist sie
in <DocLink doc="tutorial:sets" />.

## Jeder Wert einmal, und schnelle Fragen

Eine Menge wirft Duplikate von selbst weg, darum ist `set(numbers)` der kürzeste Weg, sie aus einer
Liste zu entfernen. `add(x)` legt einen Wert hinein (ist er schon da, passiert nichts), und zwei
Methoden nehmen einen heraus: `remove(x)` bricht mit einem Fehler ab, wenn `x` fehlt, `discard(x)`
tut dann einfach nichts. `x in s` fragt, ob ein Wert in der Menge ist, und `len(s)` zählt die Werte.

<PythonPanel code={examples.basics} />

Die Ausgabe ist `{1, 2, 3}` und `3`: Die Liste hatte fünf Zahlen, aber nur drei verschiedene. Nach
`add(5)` und `add(2)` ist die Menge `{1, 2, 3, 5}`, denn `2` war schon darin. `discard(9)` tut
nichts, und `remove(3)` lässt `{1, 2, 5}` übrig. Dann folgen `True`, `set()` und zuletzt
`<class 'dict'>`.

Eine leere Menge schreibst du `set()`, nicht `{}`: Leere geschweifte Klammern erzeugen ein
**dict**, eine andere Sammlung, die im nächsten Modul kommt.

Zur Reihenfolge der Ausgabe: Kleine ganze Zahlen kommen meist in der Reihenfolge heraus, aber
Python verspricht für eine Menge keine Reihenfolge, und bei Mengen aus Text kann sie bei jedem
Programmstart anders sein. Wenn du eine Menge aus Text ausgibst, setz sie darum
in <DocLink doc="sorted" />, das eine Liste in fester Reihenfolge liefert, wie im nächsten Beispiel.

## Mengen kombinieren

Mengen lassen sich kombinieren wie die Kreise eines Venn-Diagramms. Zwei Partys hatten diese Gäste:

- `a | b` ist die **Vereinigung** (englisch **union**): alle, die in `a` oder in `b` sind (oder in
  beiden).
- `a & b` ist der **Schnitt** (**intersection**): nur die, die in beiden sind.
- `a - b` ist die **Differenz** (**difference**): die aus `a`, die nicht in `b` sind.

<PythonPanel code={examples.guests} />

Die Ausgabe ist `['Ada', 'Ben', 'Cleo', 'Dan']`, dann `['Ada', 'Cleo']`, dann `['Ben']`, dann
`['Dan']`, dann `3`. `Ada` steht in `tuesday` zweimal, aber eine Menge behält sie nur einmal, also
hat `tuesday` drei Werte. Beachte: `a - b` und `b - a` sind nicht dasselbe, die Differenz hängt von
der Reihenfolge ab.

Die Schritt-Ansicht nimmt stattdessen kleine Zahlen, als Losnummern, die an zwei Tagen gezogen
wurden. Drück → oder **Abspielen**.

<StepPlayer spec={specs.tickets} trace={traces.traces.tickets} />

Achte auf diese Schritte:

- `tuesday = {3, 4, 4}` enthält nur `3` und `4`: Die zweite `4` wurde weggelassen.
- `monday | tuesday` baut eine **neue** Menge, `{1, 2, 3, 4}`, und `monday & tuesday` eine weitere
  neue, `{3}`. Die beiden Originale bleiben, wie sie waren.
- `monday.add(2)` ändert nichts, denn `2` ist schon drin. `monday.discard(1)` ändert `monday`
  selbst, zu `{2, 3}`.
- `both` und `common` bleiben, wie sie gebaut wurden: Spätere Änderungen an `monday` erreichen sie
  nicht.

<Predict code={examples.predict} output={"{2, 3}\n{1}\n{1, 2, 3, 4}\n"}>

Zwei Mengen aus Zahlen werden mit `&`, `-` und `|` kombiniert. Was zeigen die drei `print`-Zeilen?

</Predict>

<TryThis>

- Ändere im ersten Panel `unique.remove(3)` in `unique.remove(9)`. Führ es aus: Python bricht mit
  einem <DocLink doc="KeyError" /> ab, `KeyError: 9`, weil `9` nicht in der Menge ist. Schreib dann
  `unique.discard(9)` in diese Zeile: Es läuft ohne Beschwerde.
- Klick in der Schritt-Ansicht auf **Code bearbeiten** und ändere `monday.add(2)` in
  `monday.add(7)`. Wächst `monday`? Ja: Das letzte `print` zeigt dann `{2, 3, 7}`.

</TryThis>

## In eine Menge passen nur unveränderliche Werte

Eine Menge findet Werte schnell, weil sie nicht sucht: Aus jedem Wert rechnet sie eine feste Zahl
aus, wie einen Fingerabdruck, und springt zur richtigen Stelle. Dafür darf sich der Wert nach dem
Hineinlegen nie ändern, sonst passte der Fingerabdruck nicht mehr. Werte, die sich nicht ändern
können (Zahlen und Text, also **unveränderlich**, englisch **immutable**), funktionieren; Werte,
die sich ändern können, wie Listen, nicht. Python nennt die brauchbaren **hashbar** (englisch
**hashable**, siehe <DocLink doc="glossary:hashable" />). Wenn du versuchst, eine Liste in eine
Menge zu legen, bricht Python mit einem <DocLink doc="TypeError" /> ab:
`TypeError: cannot use 'list' as a set element (unhashable type: 'list')`.

## Häufige Fehler

- **`{}` für eine leere Menge.** `type({})` ist `dict`. Schreib `set()`.
- **Sich auf eine Reihenfolge verlassen.** `s[0]` scheitert mit
  `TypeError: 'set' object is not subscriptable`, und auf die Reihenfolge der Ausgabe einer Menge
  solltest du dich nicht verlassen. Nimm `sorted(s)`, wenn du die Werte der Reihe nach brauchst.
- **`set("hello")` ist nicht `{"hello"}`.** `set` nimmt die Elemente dessen, was du übergibst, und
  ein Text hat Buchstaben als Elemente: `sorted(set("hello"))` ist `['e', 'h', 'l', 'o']`, aber
  `{"hello"}` enthält das eine Wort.
- **Eine Liste in eine Menge legen.** Eine Menge kann Text und Zahlen halten, aber keine Liste,
  wie oben.
- **`remove` von etwas, das nicht da ist.** Das gibt einen `KeyError`. Nimm `discard`, wenn es
  fehlen kann.

**Merke:** Eine Menge hält jeden Wert einmal, ohne Reihenfolge und ohne Index. `set(items)` wirft
Duplikate weg, `add` und `discard` ändern sie, `in` ist schnell, und `|`, `&` und `-` liefern
Vereinigung, Schnitt und Differenz als neue Mengen. Nur unveränderliche Werte passen hinein, und
`{}` ist ein dict, schreib also `set()` für eine leere Menge.
