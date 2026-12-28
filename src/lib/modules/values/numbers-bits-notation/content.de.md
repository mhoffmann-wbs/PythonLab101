<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Ein Computer speichert jede Zahl als Reihe von **Bits**, Ziffern, die `0` oder `1` sind. Dieses Modul
zeigt andere Arten, eine Zahl im Code zu schreiben, und die Operatoren, die direkt mit diesen Bits
arbeiten.

## Andere Schreibweisen für ganze Zahlen

Im Alltag schreibst du Zahlen im **Dezimalsystem**, mit zehn Ziffern. Ein **Präfix** vor den Ziffern
sagt Python, dass es eine andere **Basis** lesen soll:

| Präfix | System                 | Ziffern      | Beispiel | Wert |
| ------ | ---------------------- | ------------ | -------- | ---- |
| keins  | dezimal (Basis 10)     | `0`-`9`      | `31`     | `31` |
| `0b`   | binär (Basis 2)        | `0`, `1`     | `0b101`  | `5`  |
| `0o`   | oktal (Basis 8)        | `0`-`7`      | `0o17`   | `15` |
| `0x`   | hexadezimal (Basis 16) | `0`-`9`, a-f | `0x1F`   | `31` |

Das sind alles gewöhnliche `int`-Werte: `print(0b101)` zeigt `5`. Das Hexadezimalsystem, kurz **Hex**,
braucht sechs Ziffern mehr und nimmt dafür die Buchstaben `a` bis `f` für zehn bis fünfzehn; Groß-
und Kleinschreibung sind egal (`0xff` und `0xFF`). Die Referenz beschreibt die Literale
unter <DocLink doc="reference:integer-literals" />.

Die Funktionen <DocLink doc="bin" />, <DocLink doc="oct" /> und <DocLink doc="hex" /> gehen den
umgekehrten Weg und geben eine Zahl als Text in diesem System aus: `bin(5)` ist `'0b101'`, `oct(15)`
ist `'0o17'` und `hex(255)` ist `'0xff'`. Hex ist beliebt, weil eine Hex-Ziffer genau vier Bits sind:
Farben auf Webseiten schreibt man als drei Hex-Zahlen für Rot, Grün und Blau, etwa `#FF8000` für
Orange, und `0xFF8000` ist dieselbe Zahl in Python.

Bei langen Zahlen setzt du Unterstriche zwischen die Ziffern: `1_000_000` ist `1000000`. Python
ignoriert sie, sie sind nur für den Leser. Eine Dezimalzahl darf nicht mit einer Null beginnen: `07`
ist ein `SyntaxError`.

## Floats in wissenschaftlicher Notation

Sehr große oder sehr kleine Floats schreibt man als Zahl mal Zehnerpotenz, mit einem `e` für „mal zehn
hoch“: `1.5e3` ist `1.5 * 10 ** 3`, also `1500.0`, und `1e-4` ist `0.0001`. Das Ergebnis ist immer ein
Float. Für sehr große und sehr kleine Werte nutzt auch `print` diese Notation: `1e16` erscheint als
`1e+16` und `1e-5` als `1e-05`. Das `+` und der zweistellige Exponent sind einfach Pythons Schreibweise.

## Bitoperatoren

Bitoperatoren arbeiten Stelle für Stelle mit den Bits ganzer Zahlen. Nimm `12` (`0b1100`) und `10`
(`0b1010`):

| Operator            | Bedeutung                                       | Beispiel                  | Binäres Ergebnis | Ergebnis |
| ------------------- | ----------------------------------------------- | ------------------------- | ---------------- | -------- |
| `&`                 | und: Ein Bit ist 1, wenn beide 1 sind           | `12 & 10`                 | `0b1000`         | `8`      |
| <code>&#124;</code> | oder: Ein Bit ist 1, wenn eins 1 ist            | <code>12 &#124; 10</code> | `0b1110`         | `14`     |
| `^`                 | xor: Ein Bit ist 1, wenn sie sich unterscheiden | `12 ^ 10`                 | `0b110`          | `6`      |
| `<<`                | Bits nach links schieben, mit 0 auffüllen       | `12 << 1`                 | `0b11000`        | `24`     |
| `>>`                | Bits nach rechts schieben, das Ende fällt weg   | `12 >> 2`                 | `0b11`           | `3`      |
| `~`                 | jedes Bit umkehren                              | `~12`                     | (negativ)        | `-13`    |

Eine Verschiebung um eins nach links verdoppelt eine Zahl, eine nach rechts halbiert sie (abgerundet).
`~x` ist immer `-x - 1`: `~5` ist `-6`. Beschrieben sind sie
unter <DocLink doc="reference:bitwise" />, <DocLink doc="reference:shifting" /> und <DocLink doc="types:bitwise" />.

Häufig braucht man sie für **Flags**: ein Bit je Ja/Nein-Einstellung. Das Beispiel speichert
Dateirechte. Jedes Recht ist ein Bit, `|` schaltet Rechte in einer Zahl ein, `&` prüft ein Bit, und
`^` kehrt es um:

<PythonPanel code={examples.flags} />

`6 0b110`: Die Zahl `6` enthält das Lese- und das Schreib-Bit. `permissions & write` ist `2`, das
`write`-Bit selbst, es ist also eingeschaltet; `permissions & execute` ist `0`, es ist also nicht
gesetzt. Jedes Ergebnis außer `0` heißt „gesetzt“. `permissions ^ write` schaltet das Schreib-Bit aus
und lässt `4` übrig.

Eine Farbe zerlegst du genauso. Bei `0xFF8000` lässt `>> 16` den Rotanteil übrig, `255`;
`(0xFF8000 >> 8) & 0xFF` den Grünanteil, `128`; `0xFF8000 & 0xFF` den Blauanteil, `0`. Die Maske
`0xFF` behält nur die untersten acht Bits.

<Predict code={examples.predict} output={'2\n7\n5\n'}>

`6` ist `0b110` und `3` ist `0b011`. Rechne jede Zeile Bit für Bit durch. Was geben sie aus?

</Predict>

<TryThis>

- Ändere die Rechte zu `read | write | execute`. Sie sind jetzt `7 0b111`.
- Ergänze `print(0xFF, 0b1111_1111, 0o377)`. Alle drei sind `255`.
- Ergänze `print(1e16)`, dann `print(1e15)`. Die erste gibt `1e+16` aus, die zweite
  `1000000000000000.0`.
- Ergänze `print(int("ff", 16))` und `print(int("101", 2))`: `int()` liest Text in einer bestimmten
  Basis und gibt `255` und `5`.

</TryThis>

## Typische Fehler

- **`&` mit einem Wort verwechseln.** `&`, `|` und `^` arbeiten mit den Bits von Zahlen: `6 | 3` ist
  `7`, nicht „6 oder 3“. Die Wörter `and` und `or` kommen bei Entscheidungen wieder.
- **`^` ist nicht „hoch“.** `2 ^ 3` ist `1` (`0b010` xor `0b011` ist `0b001`). Die Potenz ist `2 ** 3`,
  also `8`.
- **Führende Nullen.** `07` bricht mit
  `SyntaxError: leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers`
  ab. Schreibe `7`, oder `0o7`, wenn du oktal meinst.
- **Das Ergebnis von `bin()` für eine Zahl halten.** `bin(5)` ist der Text `'0b101'`, also ein `str`.

**Merke:** `0b`, `0o` und `0x` schreiben ganze Zahlen binär, oktal und hexadezimal, `_` gliedert
Ziffern, und `1.5e3` ist ein Float in wissenschaftlicher Notation. `&`, `|`, `^`, `<<`, `>>` und `~`
arbeiten mit den Bits; `~x` ist `-x - 1`.
