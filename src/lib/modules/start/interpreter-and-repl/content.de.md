<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Der Prozessor eines Computers kann kein Python lesen. Er versteht nur sehr einfache
Maschinenbefehle. Irgendetwas muss übersetzen. Bei Python ist das der **Interpreter**: ein
Programm, das deinen Python-Code liest und ausführt. Deshalb heißt Python eine
interpretierte Sprache (<DocLink doc="glossary:interpreted" />): Du gibst dem Interpreter deinen Code, und er führt ihn
sofort aus. Diese App startet bei jedem Klick auf **Im Browser ausführen** einen Interpreter für dich.

## Zwei Wege zum Interpreter

**Ein Skript.** Du schreibst die Anweisungen in eine Datei, ein **Skript**, und gibst die ganze Datei
dem Interpreter. Er führt die Zeilen von oben nach unten aus und hört dann auf. Jedes Panel in diesem
Kurs ist ein Skript. Auf deinem eigenen Computer ist ein Skript eine Datei wie `hello.py`; sie
auszuführen braucht einen Befehl im Terminal, den ein späteres Kapitel zeigt.

**Die REPL.** Der Interpreter kann auch interaktiv arbeiten. Du tippst eine Zeile, er führt sie sofort
aus und wartet auf die nächste. Er zeigt dir dafür eine Eingabeaufforderung, `>>>`. **REPL** steht für
„**R**ead, **E**valuate, **P**rint, **L**oop“, also lesen, auswerten, ausgeben, wiederholen: Er liest deine
Zeile, rechnet sie aus, gibt das Ergebnis aus und springt zur nächsten Zeile. Im Python-Tutorial heißt
das <DocLink doc="tutorial:interactive" />.

So sieht eine Sitzung aus. Die Zeilen nach `>>>` tippst du, die anderen sind die Antworten:

```text
>>> 3 + 4
7
>>> print("hi")
hi
>>> 20 * 3
60
>>> "tea"
'tea'
```

Achte auf den Unterschied. In der REPL wird **ein Wert, den du allein in eine Zeile schreibst, direkt
ausgegeben**: `3 + 4` zeigt `7`, ohne `print`. Text erscheint dabei mit Anführungszeichen (`'tea'`),
weil die REPL den Wert so zeigt, wie man ihn in Python schreibt. Ein `print(...)` zeigt dagegen nur den
Text.

## Skripte sind still

In einem Skript wird nichts automatisch ausgegeben. Python rechnet eine Zeile wie `3 + 4` zwar aus,
wirft das Ergebnis aber weg. Nur `print` bringt etwas auf den Bildschirm. Führ beide Zeilen dieses
Skripts aus:

<PythonPanel code={examples.bare} />

Die Ausgabe ist `7`, einmal: Sie stammt aus der zweiten Zeile. Die erste Zeile wurde ausgerechnet und
dann vergessen. Weil die Panels in diesem Kurs Skripte ausführen, brauchst du <DocLink doc="print" />,
sobald du einen Wert sehen willst.

<Predict code={examples.predict} output={'a\nb\n'}>

Die mittlere Zeile rechnet `2 * 5` aus. Was gibt dieses Skript aus?

</Predict>

<TryThis>

- Setz `print(` und `)` um `3 + 4` in der ersten Zeile, damit beide Zeilen ausgeben. Die Ausgabe wird
  zweimal `7`.
- Öffne die Sandbox dieser App. Sie funktioniert wie die REPL: Sie gibt den Wert einer Zeile aus, die du
  allein tippst.

</TryThis>

## Häufige Fehler

- **Erwarten, dass ein Skript Werte ausgibt.** `3 + 4` allein in einem Skript ergibt keine Ausgabe. Das
  Panel meldet dann, dass der Code ohne Ausgabe lief. Setz `print` darum.
- **`>>>` selbst mittippen.** Die Eingabeaufforderung zeigt die REPL an. In einem Skript ist eine Zeile,
  die mit `>>>` beginnt, ein `SyntaxError`.
- **Die REPL wie eine gespeicherte Datei behandeln.** Was du in die REPL tippst, ist weg, sobald du sie
  schließt. Ein Skript ist eine Datei, die du behältst und erneut ausführen kannst.

**Merke:** Der Interpreter liest deinen Code und führt ihn aus. Ein Skript ist eine Datei, die von oben
nach unten läuft und nur zeigt, was `print` ausgibt. Die REPL (`>>>`) führt eine Zeile nach der
anderen aus und gibt den Wert einer allein getippten Zeile direkt aus.
