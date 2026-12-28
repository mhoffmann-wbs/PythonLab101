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

Ein Kaffeestand fragt nach der Anzahl der Tassen. Einer tippt `abc`, ein anderer `15`, wieder
jemand tippt gar nichts. Ein Programm, das nur funktioniert, wenn alle das Richtige eintippen, ist
nicht fertig. Ein Programm zu schreiben, das **schlechte Eingaben übersteht** (**defensive**
Programmierung), beruht auf zwei Gewohnheiten. Du prüfst, was **von außen** kommt (von einer Person,
aus einer Datei), und reagierst freundlich. Und du prüfst, was du **selbst voraussetzt**, damit ein
Fehler in deinem eigenen Code das Programm genau dort stoppt, wo er passiert, mit einer klaren
Meldung, und nicht erst drei Schritte später mit einer verwirrenden. Früh und mit klarer Meldung zu
stoppen heißt **früh scheitern** (englisch: failing early).

## Fragen, bis die Antwort gültig ist

Du weißt schon, wie man einen Fehler mit `try` und `except` abfängt
(<DocLink doc="tutorial:handling-exceptions" />). Setzt du das in eine Schleife, fragt das Programm
so lange nach, bis die Antwort stimmt. An einer Antwort können zwei Dinge falsch sein: Sie ist gar
keine Zahl (`int` stoppt mit einem <DocLink doc="ValueError" />, den `except` abfängt), oder sie ist
eine Zahl außerhalb des erlaubten Bereichs (das ist kein Fehler, also prüfst du es mit `if`).

<PythonPanel code={examples.order} />

`while True:` wiederholt ohne Ende, bis `break` die Schleife verlässt. Der Schleifenrumpf macht
Folgendes:

- `input` liefert Text, und `int(text)` versucht, daraus eine Zahl zu machen.
- Klappt das nicht, gibt `except ValueError:` einen Hinweis aus, und die
  Anweisung <DocLink doc="reference:continue" /> springt sofort zurück zur Frage. Die beiden Zeilen darunter
  werden übersprungen.
- Klappt es, prüft `1 <= cups <= 10` den Bereich. Eine gute Zahl führt `break` aus. Eine Zahl
  außerhalb des Bereichs gibt einen anderen Hinweis aus, und die Schleife fragt noch einmal.

Das Panel fragt die Antwort in einem Feld ab. Tippe `abc`, dann `15`, dann `3`: Du siehst die beiden
Hinweise, und nach der dritten Antwort gibt das Programm `Ordering 3 cups.` aus.

## Zusehen, wie die Schleife zweimal läuft

Die Schritt-Ansicht gibt dem Programm zwei Antworten: erst `abc`, dann `3`. Drücke → oder
**Abspielen**.

<StepPlayer spec={specs.order} trace={traces.traces.order} />

Achte auf diese Schritte:

- Nach `text = input(...)` zeigt der Name `text` auf den Text `'abc'`. Es ist immer Text, auch wenn
  du Ziffern eintippst.
- `cups = int(text)` schlägt fehl. Die Schritt-Ansicht zeigt den Fehler in dieser Zeile, und der
  Name `cups` existiert nicht: Es wurde nichts zugewiesen.
- Die Zeile `except ValueError:` läuft, `print` schreibt den Hinweis, und `continue` schickt das
  Programm zurück zur ersten Zeile der Schleife. Der Name `text` zeigt noch auf `'abc'`, weil das
  nächste `input` noch nicht gelaufen ist.
- Die zweite Runde liest `'3'`. Diesmal klappt `int`, und `cups` zeigt auf `3`.
- Die Bereichsprüfung besteht, `break` verlässt die Schleife, und `Ordering 3 cups.` ist die letzte
  Ausgabezeile.

## Eine Funktion, die "nein" antwortet, statt abzustürzen

Eine Schleife ist ein Weg, mit schlechter Eingabe umzugehen. In einer Funktion ist oft ein anderer
Weg sauberer: Gib einen Wert zurück, der "das ist nicht gültig" bedeutet, und lass den Aufrufer
entscheiden. Der übliche Wert für "nichts" ist `None`.

<PythonPanel code={examples.parse} />

`parse_quantity` entfernt zuerst die Leerzeichen um den Text mit <DocLink doc="str.strip" />, fragt
dann mit <DocLink doc="str.isdigit" />, ob nur Ziffern übrig sind, und prüft danach den Bereich.
Sind die Daten schlecht, gibt die Funktion `None` zurück. Der Aufrufer prüft `result is None` (für
`None` fragt man üblicherweise mit `is`, nicht mit `==`) und hat zwei klare Fälle. Die Ausgabe
lautet `'4' becomes 4`, dann `'ten' is not a valid quantity`, dann `'12' is not a valid quantity`.

Diese Funktion **schaut, bevor sie springt**: Sie prüft zuerst und ruft erst dann `int` auf. Die
Schleife oben machte das Gegenteil und **bat hinterher um Verzeihung**: Sie probierte `int` und
behandelte den `ValueError`. Beide Stile sind üblich, und Python hat Namen dafür
(<DocLink doc="glossary:lbyl" /> und <DocLink doc="glossary:eafp" />). Der Stil "erst probieren"
ist hier sicherer, weil er jeden Text abdeckt, den `int` ablehnt, ohne dass du sie alle aufzählen
musst.

<Predict code={examples.predict} output={"5\n7\nNone\nNone\nNone\n"}>

Das ist dieselbe `parse_quantity`, jetzt mit fünf Antworten aufgerufen. Was gibt jede der fünf
Zeilen aus? Eine Antwort hat Leerzeichen drumherum, und eine hat einen Dezimalpunkt.

</Predict>

## `assert`: die eigenen Annahmen prüfen

Eingaben von außen können falsch sein, und damit musst du rechnen. Manchmal ist ein Wert aber falsch,
weil **dein eigener Code** einen Fehler hat, und das willst du sofort erfahren. Dafür gibt es
`assert` (<DocLink doc="reference:assert" />):

`assert condition, "message"`

Ist die Bedingung wahr, passiert nichts. Ist sie falsch, stoppt das Programm mit einem
Fehler der Art <DocLink doc="AssertionError" />, der deine Meldung trägt.

<PythonPanel code={examples.assertion} />

Der erste Aufruf gibt `3.0` aus. Der zweite stoppt, und die letzte Zeile des Tracebacks lautet
`AssertionError: average needs at least one price`. Sie nennt das Problem und zeigt auf die Zeile
des `assert`. Ohne es käme derselbe Aufruf bis zur Division und stoppte dort mit
`ZeroDivisionError: division by zero`, was nichts über die wahre Ursache sagt: Niemand sollte
`average` mit einer leeren Liste aufrufen.

Ein `assert` sagt: "Das muss hier wahr sein, sonst ist mein Programm falsch." Es ist nicht für
Eingaben einer Person gedacht. Dafür gibt es einen technischen Grund: Python lässt sich mit der
Option `-O` starten (`python -O program.py`), und dann wird jede `assert`-Zeile **übersprungen**.
Dasselbe Programm gibt auf diese Weise `3.0` aus und stoppt dann bei der Division mit
`ZeroDivisionError: division by zero`. Die Regel lautet also:

- Eingaben von außen (von einer Person, aus einer Datei): immer mit `if` oder `try` prüfen.
- Eigene Annahmen wie "diese Liste ist an dieser Stelle nie leer": Hier ist `assert` das richtige
  Werkzeug, und das Programm muss auch ohne das `assert` korrekt sein.

<TryThis>

- Tippe im Bestell-Panel `0`, dann `4`. Das Programm fragt nach der `0` noch einmal und bestellt 4
  Tassen. Ändere dann `1 <= cups <= 10` in `0 <= cups <= 10`, starte erneut und tippe `0`: Jetzt
  bestellt es 0 Tassen.
- Ändere im `assert`-Panel `average([])` in `average([5])`. Der Lauf stoppt nicht mehr, und die
  zweite Zeile gibt `5.0` aus.

</TryThis>

## Typische Fehler

- **Nur eines der zwei Dinge prüfen.** Eine Schleife mit nur `int(text)` stoppt bei `abc`. Eine
  Schleife, die nur den Bereich prüft, stürzt bei `abc` ab, bevor sie die Bereichsprüfung erreicht.
  Du brauchst beides.
- **`isdigit` benutzen und glauben, es decke Zahlen ab.** `"-2".isdigit()` und `"3.5".isdigit()`
  sind beide `False`, weil `-` und `.` keine Ziffern sind. Das passt für eine Anzahl, aber nicht für
  jede Art von Zahl.
- **`assert` benutzen, um zu prüfen, was eine Person getippt hat.** Mit `python -O` verschwindet die
  Prüfung, und schlechte Eingaben kommen ungehindert durch. Nimm für Eingaben `if` oder `try`.
- **Keine Meldung.** `assert x > 0` allein ergibt nur `AssertionError`. Mit einer Meldung wie
  `assert x > 0, "x must be positive"` siehst du, was falsch war.
- **Eine Schleife, die nie endet.** `while True:` braucht ein `break`, das wirklich erreichbar ist.
  Endet jeder Weg durch den Schleifenrumpf in `continue`, fragt das Programm ewig.

In Kapitel 13 siehst du, wie du einen schlechten Wert mit `raise` in einen eigenen Fehler
verwandelst.

**Merke:** Prüfe, was von außen kommt, und beantworte schlechte Daten freundlich: mit einer Schleife
aus `try`/`except` und Bereichsprüfung, die erneut fragt, oder mit einer Funktion, die bei schlechten
Daten `None` zurückgibt. Nimm `assert condition, "message"` nur für eigene Annahmen, damit ein Fehler
im Code das Programm früh und mit klarer Meldung stoppt. Nimm es nie für Eingaben, denn `python -O`
entfernt es.
