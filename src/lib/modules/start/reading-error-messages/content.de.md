<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Jeder, der programmiert, sieht jeden Tag Fehler. Ein Fehler ist kein Urteil über dich; er ist Pythons
Hinweis, wo genau es nicht weiterkam. Die Meldung wirkt anfangs kryptisch, hat aber immer dieselben
Teile, und wenn du sie kennst, liest du sie in Sekunden.

Python meldet einen **Fehler** (auch **Exception** genannt), wenn es eine Anweisung nicht ausführen kann.
Die Meldung heißt **Traceback**. Die Arten von Fehlern stehen unter <DocLink doc="exceptions" />. Hier ist ein Programm mit einem Fehler in Zeile 4: `quantity` hat nie einen
Wert bekommen. Führ es aus:

<PythonPanel code={examples.runtime} />

Das Panel zeigt erst die Ausgabe, dann den Fehler. Zwei Zeilen wurden noch ausgegeben, bevor etwas
schiefging, und `Done` wurde nie erreicht:

```text
Item: tea

Traceback (most recent call last):
  File "main.py", line 4, in <module>
    print("Cost:", price * quantity)
                           ^^^^^^^^
NameError: name 'quantity' is not defined
```

(Das Panel zeigt Ausgabe und Traceback in getrennten Kästen; die Leerzeile oben trennt sie hier nur.)
Lies den Traceback von unten nach oben:

1. **Die letzte Zeile** ist die wichtigste. Sie beginnt mit dem **Typ** des Fehlers, `NameError`, dann
   folgen ein Doppelpunkt und eine **Meldung** in Worten: `name 'quantity' is not defined`.
2. **Die Codezeile** darüber zeigt die Anweisung, die gescheitert ist, und die `^`-Zeichen
   unterstreichen den Teil, den Python gerade ansah, als es scheiterte: `quantity`.
3. **Die `File`-Zeile** darüber sagt, wo: `main.py` ist dein Programm und `line 4` die Zeilennummer.
   Zeilen zählen ab 1, und Leerzeilen und Kommentare zählen mit. Das Ende dieser Zeile, `in <module>`,
   bedeutet „auf der obersten Ebene deines Programms“.

Unter dem Traceback ergänzt das Panel einen kurzen Kasten mit einer Erklärung in einfachen Worten. Dieser
Kasten ist eine Hilfe dieser App und gehört nicht zu Python; der Traceback darüber ist genau das, was
Python sagt. Bei diesem Fehler trägt der Kasten die Überschrift **Unbekannter Name**.

<Predict code={examples.predict} output={'one\n'}>

Das Programm scheitert in der mittleren Zeile: `10 / 0` lässt sich nicht ausrechnen. Welche Ausgabe
erscheint vor dem Fehler?

</Predict>

Der Text vor dem Fehler bleibt erhalten, weil Python diese Zeilen schon ausgeführt hatte. Der Fehler
stoppt das Programm nur in der Zeile, in der er auftritt.

## Zwei Arten von Fehlern

**Laufzeitfehler** wie der oben passieren, während das Programm läuft. Alles vor der fehlerhaften Zeile ist
gelaufen, und seine Ausgabe wird angezeigt. Die Namen, die dir am häufigsten begegnen:

- `NameError`: Du hast einen Namen benutzt, der noch keinen Wert hat, oft wegen eines Tippfehlers oder
  einer fehlenden Zuweisung.
- `TypeError`: Ein Wert hat den falschen Typ für die Anweisung. `print("Age: " + 30)` bricht mit
  `TypeError: can only concatenate str (not "int") to str` ab: `+` verbindet Text mit Text, aber `30`
  ist eine Zahl. Nimm stattdessen ein Komma: `print("Age:", 30)`.
- `ZeroDivisionError`: `print(10 / 0)` bricht mit `ZeroDivisionError: division by zero` ab. Eine Division
  durch null hat kein Ergebnis.

Jeder Typ hat einen eigenen Eintrag in der Dokumentation, mit einer kurzen Beschreibung, wann er
auftritt: <DocLink doc="NameError" />, <DocLink doc="TypeError" /> und <DocLink doc="ZeroDivisionError" />.

**Syntaxfehler** werden gefunden, bevor irgendetwas läuft. Python liest zuerst das ganze Programm, und wenn
eine Zeile kein gültiges Python ist (eine fehlende Klammer, ein überzähliges Zeichen), startet es gar nicht.
Dann wird nichts ausgegeben, nicht einmal die Zeilen über dem Fehler. Hier erscheint `Start` nicht:

<PythonPanel code={examples.syntax} />

Ein Syntaxfehler hat keine Überschrift `Traceback (most recent call last):`, nur Datei, Zeile, Codezeile
und ein einzelnes `^`, dann `SyntaxError: invalid syntax` (siehe <DocLink doc="SyntaxError" />). Das `^` zeigt auf die Stelle, an der Python
das Problem bemerkt hat. Der eigentliche Fehler kann etwas früher liegen; schau also auch aufs Ende der
vorigen Zeile. Hier trägt der Kasten unter dem Traceback die Überschrift **Ungültige Syntax**.

<TryThis>

- Ändere im ersten Panel `quantity` in `1` und führe es erneut aus. Alle drei Zeilen werden ausgegeben, das
  Programm ist in Ordnung.
- Setz `print("Age: " + 30)` in ein Panel und führe es aus. Lies die letzte Zeile und behebe es dann mit einem
  Komma.
- Lösch im zweiten Panel das `+` vor der schließenden Klammer. Das Programm läuft.

</TryThis>

## Häufige Fehler

- **Von oben lesen.** Die ersten Zeilen eines Tracebacks sind der Weg, die letzte Zeile ist die Antwort.
  Fang unten an.
- **Die Zeilennummer ignorieren.** Der Fehler steht in dieser Zeile oder kurz davor. Schau zuerst dort nach,
  bevor du etwas anderes änderst.
- **Das Falsche reparieren.** Führ das Programm nach jeder Änderung erneut aus. Ein behobener Fehler
  zeigt oft den nächsten, weil Python beim ersten stehen bleibt.
- **Den Hinweis übergehen.** Eine Meldung wie `Did you mean: 'price'?` ist Pythons Vermutung zu einem
  Tippfehler. Prüf sie; sie stimmt oft.

**Merke:** Lies einen Traceback von unten: Die letzte Zeile nennt Fehlertyp und Meldung, die Zeile darüber
zeigt den Code, und die `File`-Zeile gibt die Zeilennummer. Ein Syntaxfehler wird gefunden, bevor etwas
läuft; ein Laufzeitfehler stoppt das Programm in seiner Zeile, nachdem frühere Ausgaben erschienen sind.
