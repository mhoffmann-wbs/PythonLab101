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

Eine Kassiererin soll eine Rechnung auf null Personen aufteilen. Sie erfindet keine Antwort,
sondern hält an und sagt, dass das nicht geht. Python verhält sich genauso. Wenn es eine
Operation nicht ausführen kann, rät es nicht: Es erzeugt eine **Exception** (deutsch: Ausnahme), ein Objekt, das
beschreibt, was schiefging, und der normale Ablauf des Programms hält an. Eine Exception hat
einen **Typ** (ihren Namen, etwa `ZeroDivisionError`) und eine **Meldung** (ein Satz mit
Einzelheiten, etwa `division by zero`). Typ und Meldung stehen in der letzten Zeile des
Tracebacks, den du schon lesen kannst. Die eingebauten Exceptions findest du hier: <DocLink doc="exceptions" />.

Exceptions sind normal. Eine Eingabe kann falsch sein, eine Datei kann fehlen, eine Liste kann
leer sein. Jede Programmiererin und jeder Programmierer schreibt Programme, die solche Fälle
treffen, und eine Exception ist Pythons Art, einen davon zu melden. Wenn wir sagen, eine Exception
wird **ausgelöst** (englisch **raised**), meinen wir: Sie wurde erzeugt, und Python sucht etwas,
das sich um sie kümmert. Das nächste Modul zeigt mit `try` und `except`, wie du selbst mit
Exceptions umgehst. Hier siehst du, was passiert, wenn sich nichts kümmert.

## Eine Exception wandert den Aufrufstapel hinauf

Erinnere dich an den Aufrufstapel aus dem Kapitel über Funktionen: Jede laufende Funktion hat
einen Frame, und der Frame verschwindet, wenn die Funktion zurückkehrt. Eine Exception beendet
eine Funktion ebenfalls, aber ohne Rückgabewert. Python bricht die Funktion dort ab, wo die
Exception ausgelöst wurde, entfernt ihren Frame und reicht die Exception an den **Aufrufer**
weiter, die Zeile, die die Funktion aufgerufen hat. Diese Zeile kann nicht fertig werden, also
wird auch der Aufrufer abgebrochen, und die Exception wandert zu dessen Aufrufer. Das wiederholt
sich, bis etwas die Exception behandelt oder die oberste Ebene des Programms erreicht ist. Dann
endet das ganze Programm, und Python gibt den Traceback aus.

Hier ruft `report` die Funktion `average` auf, und `average` teilt durch die Anzahl der Punkte.
Die Liste ist leer, also wird durch null geteilt. Drück → oder **Abspielen** und sieh dir die
Frames an.

<StepPlayer spec={specs.average} trace={traces.traces.average} />

Achte auf diese Schritte:

- `report(scores)` und dann `average(values)` legen zwei Frames auf den Stapel, einen über den
  anderen. Beide Namen `values` zeigen auf dieselbe leere Liste. `print("Scores:", values)` hat
  schon `Scores: []` ausgegeben.
- `total = sum(values)` funktioniert: Die Summe einer leeren Liste ist `0`.
- `total / len(values)` ist `0 / 0`, und das hat keine Antwort. Zeile 3 löst
  `ZeroDivisionError: division by zero` aus. Das `return` passiert nie, `average` gibt also
  nichts zurück.
- Der Frame von `average` verschwindet, und die Exception steckt jetzt in `report`, in der
  Zeile, die `average` aufgerufen hat (Zeile 8). Diese Zeile kann nicht fertig werden, also gibt
  `print("Average:", ...)` nichts aus, und `print("Report done")` läuft nie.
- Auch der Frame von `report` verschwindet, und die Exception ist auf der obersten Ebene, bei
  `report(scores)`. Nichts behandelt sie, also hält das Programm an, und `print("The end")` läuft
  nie. Die einzige Ausgabe ist `Scores: []`.

Der Traceback listet dieselben drei Ebenen auf, die äußerste zuerst, und die letzte Zeile ist die
Exception:

```text
Traceback (most recent call last):
  File "main.py", line 13, in <module>
    report(scores)
  File "main.py", line 8, in report
    print("Average:", average(values))
  File "main.py", line 3, in average
    return total / len(values)
ZeroDivisionError: division by zero
```

(Der echte Traceback hat unter den Codezeilen noch Markierungszeilen aus `~~~^^^`; sie sind hier
weggelassen.) Jede `File`-Zeile ist ein Frame mit der Zeile, in der er stand. Der erste Eintrag
ist die oberste Ebene des Programms, der letzte die Stelle, an der die Exception ausgelöst wurde:
der Weg, den Python nach unten genommen hat. Die Exception ist dann denselben Weg zurückgewandert,
vom untersten Eintrag bis nach oben.

<PythonPanel code={examples.average} />

<Predict code={examples.predict} output={'start\n2.0\n'}>

`half(0)` teilt durch null. Welche Zeilen Ausgabe erscheinen, bevor das Programm anhält?

</Predict>

<TryThis>

- Ändere im Panel oben `scores = []` in `scores = [4, 5]` und führe es erneut aus. Es wird keine
  Exception ausgelöst, alle vier Zeilen werden ausgegeben, und der Durchschnitt ist `4.5`.
- Klick in der Schritt-Ansicht auf **Code bearbeiten** und mach dieselbe Änderung. Der Stapel
  wächst weiterhin auf zwei Funktions-Frames, aber dann verschwinden beide nacheinander mit einem
  `return`, wie gewohnt.

</TryThis>

## Häufige Arten von Exceptions

Ein paar Typen begegnen dir immer wieder. Jeder sagt dir, um welche Art von Problem es geht:

| Typ                                 | Bedeutung                                                   | Beispiel        |
| ----------------------------------- | ----------------------------------------------------------- | --------------- |
| <DocLink doc="ValueError" />        | der Typ passt, aber der Wert ergibt keinen Sinn             | `int("abc")`    |
| <DocLink doc="TypeError" />         | ein Wert hat den falschen Typ für die Operation             | `"5" + 5`       |
| <DocLink doc="ZeroDivisionError" /> | Division durch null                                         | `1 / 0`         |
| <DocLink doc="IndexError" />        | eine Position liegt außerhalb einer Liste oder eines Textes | `[1, 2, 3][5]`  |
| <DocLink doc="KeyError" />          | ein Schlüssel steht nicht im Dictionary                     | `{"a": 1}["b"]` |
| <DocLink doc="NameError" />         | ein Name hat noch keinen Wert                               | `print(total)`  |

Die letzten Zeilen, die Python dafür ausgibt, sind `ValueError: invalid literal for int() with
base 10: 'abc'`, `TypeError: can only concatenate str (not "int") to str`, `ZeroDivisionError:
division by zero`, `IndexError: list index out of range`, `KeyError: 'b'` und `NameError: name
'total' is not defined`. Der Typ sagt dir, um welche Art von Problem es geht, die Meldung liefert
die Einzelheiten.

## Häufige Fehler

- **Eine Exception für ein Zeichen schlechter Programmierung halten.** Exceptions sind Pythons
  normaler Weg, ein Problem zu melden. Auch gute Programme begegnen ihnen und entscheiden, was
  dann geschieht.
- **Nur die Zeile ansehen, in der die Exception ausgelöst wurde.** Der letzte Eintrag des
  Tracebacks zeigt, wo es passiert ist, aber die Ursache steckt oft in Daten, die weiter oben
  herkamen. Hier ist die Division richtig; die leere Liste ist das eigentliche Problem. Lies alle
  Einträge.
- **Erwarten, dass die Zeilen nach dem fehlgeschlagenen Aufruf laufen.** Sobald eine Exception
  ausgelöst ist, wird der Rest jeder Funktion auf dem Weg übersprungen, und der Rest des Programms
  ebenfalls. Früher Ausgegebenes bleibt: `Scores: []` wurde angezeigt.
- **Ein Teilergebnis erwarten.** `print("Average:", average(values))` gab nichts aus, nicht einmal
  `Average:`, denn Python braucht den Wert von `average(values)`, bevor es die Zeile ausgeben kann.

**Merke:** Eine Exception wird ausgelöst, wenn Python eine Operation nicht ausführen kann. Sie hat
einen Typ und eine Meldung, beendet die Funktion, in der sie auftritt, und geht dann an den
Aufrufer, immer weiter, bis etwas sie behandelt oder sie die oberste Ebene erreicht und das
Programm mit einem Traceback anhält. Exceptions sind normal; das nächste Modul zeigt, wie du sie
behandelst.
