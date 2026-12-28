<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Alles, womit ein Programm arbeitet, ist ein **Wert**: eine Zahl, ein Stück Text, ein Ja oder ein
Nein. Schreibst du einen Wert direkt in den Code, etwa `42` oder `"Tea"`, heißt diese geschriebene
Form **Literal**. Python liest das Literal und erzeugt daraus den Wert.

Jeder Wert hat einen **Typ**, der sagt, was für ein Wert es ist und was du damit tun kannst. Python
kennt diese grundlegenden Typen:

| Literal          | Typ        | Was es ist                     |
| ---------------- | ---------- | ------------------------------ |
| `42`, `-7`       | `int`      | eine ganze Zahl (Integer)      |
| `3.5`, `7.0`     | `float`    | eine Zahl mit Dezimalpunkt     |
| `"Tea"`, `'Tea'` | `str`      | Text (String)                  |
| `True`, `False`  | `bool`     | ein Ja oder ein Nein (Boolean) |
| `None`           | `NoneType` | „hier ist kein Wert“           |

Die eingebaute Funktion <DocLink doc="type" /> verrät dir den Typ eines Werts. Starte das Panel: Die
ersten fünf Zeilen geben den Typ je eines Literals aus.

<PythonPanel code={examples.kinds} />

`<class 'int'>` heißt: Der Typ ist `int`. Alle Literale findest du in der Referenz
unter <DocLink doc="reference:literals" />.

## Zahlen: int und float

`7` und `7.0` sind für die Mathematik dieselbe Zahl, für Python nicht. `7` ist ein `int`; sobald ein
Dezimalpunkt dabei ist, ist der Wert ein `float`, auch wenn dahinter nichts mehr kommt. Ein Float
wird immer mit Dezimalpunkt ausgegeben: `print(7.0)` zeigt `7.0`. Python nimmt einen Punkt, nie ein
Komma: `3.5`, nicht `3,5`.

## Text: str

Ein String steht zwischen Anführungszeichen. Einfache und doppelte sind gleichwertig, `'Tea'` und
`"Tea"` sind also derselbe Wert. Praktisch ist beides, wenn der Text selbst ein Anführungszeichen
enthält: `'She said "hi"'` braucht keine Extraarbeit, das macht Zeile 7 im Panel.

Ein **Backslash** `\` in einem String leitet eine **Escape-Sequenz** ein, ein Sonderzeichen, das sich
schlecht tippen lässt:

- `\n` ist ein Zeilenumbruch, `"Tea\nCoffee"` erscheint also in zwei Zeilen (Zeile 6).
- `\"` ist ein doppeltes Anführungszeichen, das den String nicht beendet, wie in Zeile 8. Beide
  Zeilen geben dasselbe aus.

Drei Anführungszeichen hintereinander, `"""`, beginnen einen **dreifach quotierten String**, der über
mehrere Zeilen gehen darf. Der Zeilenumbruch im Code gehört zum Text (Zeilen 9 und 10).

Eine Zahl in Anführungszeichen ist **keine** Zahl. `"42"` ist ein `str`: zwei Zeichen, eine `4` und
eine `2`. Die Anführungszeichen bestimmen den Typ, wie Zeile 3 zeigt.

## True, False und None

`True` und `False` sind die beiden Werte vom Typ `bool`. Man schreibt sie mit großem Anfangsbuchstaben
und ohne Anführungszeichen. `None` ist ein eigener Wert und bedeutet „hier ist noch nichts“ oder
„kein Ergebnis“. Er ist der einzige Wert vom Typ `NoneType`.

<Predict code={examples.predict} output={"<class 'str'>\n<class 'bool'>\n"}>

Einer der beiden Werte ist Text, der zufällig wie ein Wort aussieht, der andere ein echter `bool`.
Was geben die beiden Zeilen aus?

</Predict>

<TryThis>

- Ergänze `print(type(-5))` und `print(type(2.0))`. Ein Minuszeichen ändert den Typ einer Zahl nicht.
- Ergänze `print("a\\b")`. Python braucht zwei Backslashes für einen, denn ein Backslash leitet eine
  Escape-Sequenz ein.
- Ändere `42` in der ersten Zeile zu `42.0`, dann zu `"42"`, und sieh zu, wie sich der Typ ändert.

</TryThis>

## Typische Fehler

- **Die Anführungszeichen vergessen.** `print(Hello)` bricht mit
  `NameError: name 'Hello' is not defined` ab: Ohne Anführungszeichen liest Python `Hello` als Namen,
  nicht als Text.
- **Ein anderer Buchstabe groß oder klein.** `true` ist nicht `True`. Python bricht mit
  `NameError: name 'true' is not defined. Did you mean: 'True'?` ab.
- **Ein Anführungszeichen in derselben Art Anführungszeichen.** Im Panel unten endet der String am
  zweiten `'`, und Python bricht mit `SyntaxError: unterminated string literal (detected at line 1)`
  ab. Setze doppelte Anführungszeichen um den Text (`"It's"`) oder schreibe `\'`.

<PythonPanel code={examples.quotes} />

**Merke:** Ein Literal ist ein Wert, der im Code steht. Sein Typ entscheidet, was er ist: `7` ist ein
`int`, `7.0` ein `float`, `"7"` ein `str`, `True` ein `bool`, und `None` heißt: kein Wert. `type()`
zeigt den Typ.
