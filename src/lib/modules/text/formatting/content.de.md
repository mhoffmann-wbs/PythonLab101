<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Ein Kassenzettel zeigt in einer Zeile "Total: 12.50" und richtet in der nächsten die Preise in einer
ordentlichen Spalte aus. Beides ist dieselbe Aufgabe: Werte (ein Name, eine Zahl) nehmen und daraus
**Ausgabetext** bauen. Dieses Modul zeigt die Werkzeuge dafür: Text zusammenfügen, `print`
steuern und den **f-String**, der Werte direkt in einen Satz einsetzt und bestimmt, wie jeder
aussieht.

## Zusammenfügen mit + braucht auf beiden Seiten Text

Du weißt, dass `+` zwei Strings verbindet. Einen String und eine Zahl verbindet es nicht:

<PythonPanel code={examples.plus} />

Der Lauf bricht mit `TypeError: can only concatenate str (not "int") to str` ab. Ein <DocLink doc="TypeError" /> heißt: Ein Wert hat für diese Operation den falschen Typ, und Python
rät nicht, wie die Zahl geschrieben werden soll. Du sagst es mit <DocLink doc="str" />, das jeden
Wert in Text verwandelt: `"Total: " + str(5)` ergibt `Total: 5`.

<PythonPanel code={examples.plusFixed} />

Das funktioniert, aber ein Satz mit drei Werten braucht drei `str()`-Aufrufe und viele `+`. Es geht
kürzer.

## print: Trenner und Ende

`print` nimmt schon mehrere, durch Kommas getrennte Werte und schreibt ein Leerzeichen dazwischen.
Zwei **Schlüsselwort-Argumente** ändern das. Ein Schlüsselwort-Argument wird mit seinem Namen
übergeben, `name=wert`, nach den übrigen Werten:

- `sep` ist der **Trenner** (englisch _separator_), der zwischen den Werten steht. Normal ist ein
  Leerzeichen.
- `end` wird nach dem letzten Wert geschrieben. Normal ist ein Zeilenumbruch, deshalb beginnt jedes
  `print` eine neue Zeile.

<PythonPanel code={examples.sepEnd} />

Die Ausgabe ist `a-b-c`, dann `loading...done` in **einer** Zeile (das erste `print` endet mit
`...` statt mit einem Zeilenumbruch), dann `xy`: `sep=""` schreibt nichts zwischen die Werte. Alle
Optionen von `print` stehen unter <DocLink doc="print" />.

## f-Strings

Ein **f-String** ist ein String mit einem `f` direkt vor dem öffnenden Anführungszeichen. Alles in
geschweiften Klammern `{...}` ist darin kein Text, sondern ein **Ausdruck**: Python rechnet ihn aus
und schreibt seinen Wert in den Text, für dich in einen String umgewandelt.

<PythonPanel code={examples.fstring} />

Die Ausgabe ist:

- `Ada is 36`: `{name}` und `{age}` werden durch die Werte ersetzt.
- `next year: 37`: In den Klammern darf jeder Ausdruck stehen, hier `age + 1`.
- `{age} is 36`: Für eine echte Klammer schreibst du sie doppelt, `{{` und `}}`. Das erste `{age}`
  ist jetzt gewöhnlicher Text, das zweite ein Wert.
- `age=36`: `{age=}` schreibt den Ausdruck, ein Gleichheitszeichen und seinen Wert. Das hilft, beim
  Fehlersuchen einen Wert anzusehen. Mit `{age + 1=}` erhältst du `age + 1=37`.

Der f-String ist in <DocLink doc="tutorial:f-strings" /> beschrieben und in <DocLink doc="reference:f-strings" /> genau definiert, und das Glossar hat <DocLink doc="glossary:f-string" />. Es gibt zwei ältere Wege für dasselbe, die Methode
`"{} is {}".format(name, age)` und den `%`-Operator in `"%s is %d" % (name, age)`. Du begegnest
ihnen in altem Code. Beide ergeben hier `Ada is 36`, aber du brauchst sie nicht.

## Formatangaben: Nachkommastellen, Breite, Ausrichtung

Nach dem Ausdruck kannst du einen Doppelpunkt und eine **Formatangabe** setzen, ein kurzer Code
dafür, wie der Wert geschrieben wird: `{wert:angabe}`. Die ganze Sprache steht in <DocLink doc="lib:format-spec" />. Das sind die wichtigsten:

- `{3.14159:.2f}` schreibt `3.14`. `.2f` heißt: Float mit zwei Stellen nach dem Punkt (gerundet).
- `{'Ada':>8}`, `{'Ada':<8}` und `{'Ada':^8}` füllen den Wert mit Leerzeichen auf eine **Breite**
  von 8 Zeichen auf: `>` schiebt ihn nach rechts, `<` nach links, `^` in die Mitte. Das geht für
  Strings und für Zahlen, nur stehen Zahlen von selbst rechts und Strings links.
- `{1234567:,}` schreibt `1,234,567`: ein Komma als Tausendertrenner.
- `{7:05d}` schreibt `00007`: `d` ist eine ganze Zahl, `5` die Breite, und die `0` füllt die freien
  Stellen mit Nullen statt mit Leerzeichen.
- `{0.256:.1%}` schreibt `25.6%`: `%` multipliziert mit 100 und hängt das Prozentzeichen an, und
  `.1` gibt eine Nachkommastelle.

<PythonPanel code={examples.specs} />

Die Ausgabe ist, Zeile für Zeile, `3.14`, dann `[     Ada][Ada     ][  Ada   ]`, dann
`[      42][42      ][   42   ]`, dann `1,234,567`, dann `00007`, dann `25.6%`. Die Klammern zeigen
nur, wo das Feld beginnt und endet. Ist der Wert breiter als die Breite, wird nichts abgeschnitten.

Die Teile lassen sich kombinieren, in dieser Reihenfolge: Breite, dann `,`, dann `.2f`. So ist
`{1234.5:>10,.2f}` ein Float mit Tausenderkomma und zwei Nachkommastellen, rechtsbündig auf 10
Stellen.

## Ein Kassenzettel in Spalten

Jetzt alles zusammen: fünf Zeilen mit einem Artikel zu 399.50, mit Kopfzeile und Summe. Die
Schleife `for qty in range(1, 6)` zählt die Menge, `total += line` addiert die Beträge, und in der
Kopfzeile und in jeder Zeile steht dieselbe Breite, damit die Spalten untereinander stehen.

<PythonPanel code={examples.receipt} />

Die Ausgabe ist eine Tabelle, deren letzte zwei Zeilen `  5  399.50  1,997.50` und
`        Sum  5,992.50` sind: Die Beträge haben zwei Nachkommastellen und ein Tausenderkomma, und alle
Zahlen enden an derselben Stelle. In der Kopfzeile richtet `{'Qty':>3}` einen String genauso
rechtsbündig aus wie eine Zahl.

<Predict code={examples.predict} output={'\x20\x20\x2012!3.1!1,000,000\n009\n50%\n'}>

Drei Zeilen, jede mit Formatangaben, die du kennst. Was gibt jede aus? Zähle in der ersten die
Leerzeichen.

</Predict>

<TryThis>

- Ändere im Kassenzettel-Panel `{price:>7.2f}` in `{price:>7.1f}`. Die Preisspalte zeigt jetzt
  `399.5`, mit einer Nachkommastelle.
- Ändere `{qty:>3}` in der Schleife (nicht in der Kopfzeile) in `{qty:03d}`. Die erste Zeile
  beginnt jetzt mit `001`.
- Ändere die erste Zeile in `price = 1.5` und sieh dir die Summe an. Sie ist `22.50`, die Summe von
  1.5, 3.0, 4.5, 6.0 und 7.5.

</TryThis>

## Häufige Fehler

- **Das `f` vergessen.** `print("{name}")` ist ein gewöhnlicher String und gibt `{name}`
  unverändert aus.
- **Text und Zahl mit `+` verbinden.** `"Age: " + 36` gibt
  `TypeError: can only concatenate str (not "int") to str`. Nimm `str(36)` oder einen f-String.
- **Der falsche Typbuchstabe.** `{2.5:d}` bricht mit
  `ValueError: Unknown format code 'd' for object of type 'float'` ab: `d` ist für ganze Zahlen, `f`
  für Floats. Das ist ein <DocLink doc="ValueError" />: Der Typ stimmt, der Wert passt nicht.
  Umgekehrt geht es: `{2:.2f}` schreibt `2.00`.
- **Mit einem formatierten Ergebnis rechnen.** `f"{2.5:.2f}"` ist ein String, keine Zahl.
  Formatiere erst ganz am Ende, beim Ausgeben.
- **Vergessen, dass `end` ersetzt wird.** `print("a", end="")` beginnt keine neue Zeile, die
  nächste Ausgabe geht in derselben Zeile weiter.

**Merke:** `+` verbindet nur Strings, Zahlen brauchen also `str()`, und ein f-String `f"{wert}"`
erledigt das für dich, mit jedem Ausdruck in den Klammern. `print(..., sep=..., end=...)` ändert,
was zwischen den Werten und nach dem letzten steht. Nach einem Doppelpunkt formt die Formatangabe
den Wert: `.2f` Nachkommastellen, `>8` `<8` `^8` Breite und Ausrichtung, `,` Tausender, `05d`
Nullen auffüllen, `.1%` Prozent.
