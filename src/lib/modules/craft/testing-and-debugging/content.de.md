<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Du schreibst eine Funktion, die die Wörter in einem Text zählt, probierst sie mit einem Satz aus,
siehst die richtige Zahl und machst weiter. Wochen später liefert sie eine falsche Zahl für einen
Text, den jemand eingefügt hat. Ein **Test** ist ein kleines Stück Code, das deine Funktion mit
einer Eingabe aufruft, deren Antwort du schon kennst, und das Ergebnis prüft. Du schreibst ihn
einmal, und von da an wiederholt der Computer die Prüfung für dich, jedes Mal, wenn du etwas
änderst. Diese Lektion zeigt, wie du Tests schreibst und was du tust, wenn einer fehlschlägt oder
ein Programm etwas anderes tut als erwartet: **Debuggen**, die Suche nach dem **Bug**, dem Fehler
im Code.

## Ein Test mit assert

`assert` kennst du schon aus der Lektion über defensive Eingabeprüfung
(<DocLink doc="reference:assert" />): Ist die Bedingung falsch, stoppt das Programm mit
einem <DocLink doc="AssertionError" />. Mehr braucht ein Test nicht. Hier ein erster Versuch für
`word_count`, mit drei Prüfungen, deren Antwort du vorher kennst:

<PythonPanel code={examples.buggy} />

Die ersten beiden Prüfungen laufen durch und geben nichts aus. Die dritte stoppt den Lauf:
`AssertionError`, mit Verweis auf Zeile 7, `assert word_count("") == 0`. Ein leerer Text hat keine
Wörter, aber die Funktion antwortet `1`: Sie zählt die Leerzeichen und addiert eins, und ein leerer
Text hat kein Leerzeichen zum Zählen. Der Test hat einen Bug gefunden, den die beiden freundlichen
Beispiele versteckt haben. Eingaben am Rand des Erlaubten (ein leerer Text, ein einzelnes Element,
null, ein sehr langer Text) solltest du gezielt testen, denn dort sitzen die Bugs.

Repariere die Funktion, indem du <DocLink doc="str.split" /> die Arbeit überlässt: Ohne Argument
schneidet es einen Text an jeder Folge von Leerraum, und ein leerer Text ergibt eine leere Liste.
Dazu zwei weitere Randfälle, ein doppeltes Leerzeichen und ein Text nur aus Leerzeichen:

<PythonPanel code={examples.fixed} />

Alle fünf Prüfungen laufen durch, das Programm gibt `All checks passed` aus. Das ist schon ein
brauchbarer Test, hat aber zwei Schwächen. Das erste fehlschlagende `assert` stoppt das Programm,
du erfährst also immer nur von einem Problem. Und der Bericht besteht nur aus einer Zeilennummer
und dem Wort `AssertionError`, ohne zu sagen, was die Funktion geliefert hat.

## Ein Test mit unittest

Pythons Standardbibliothek bringt dafür das Modul <DocLink doc="lib:unittest" /> mit. Ein Test ist
eine Methode in einer Klasse, die von <DocLink doc="unittest.TestCase" /> erbt. Der Methodenname
muss mit `test` beginnen. Darin benutzt du statt eines nackten `assert` die Methoden von
`TestCase`:

- `assertEqual(a, b)` (<DocLink doc="unittest.TestCase.assertEqual" />) schlägt fehl, wenn `a` und `b` nicht
  gleich sind, und der Bericht zeigt beide Werte.
- `assertRaises(ValueError)` (<DocLink doc="unittest.TestCase.assertRaises" />) prüft, dass der Code die
  genannte Art von Exception **auslöst**. Man benutzt es mit `with`
  (<DocLink doc="reference:with" />): Die Zeilen im `with`-Block müssen mit dieser Exception enden,
  sonst schlägt der Test fehl.

<PythonPanel code={examples.suite} />

Jede Methode ist ein Test, und unittest führt alle nacheinander aus, auch wenn einer fehlschlägt.
Für jeden Test gibt es eine Zeile, die auf `ok` endet, dann `Ran 4 tests in` und die benötigte Zeit,
am Ende `OK`. Die Zeit ändert sich von Lauf zu Lauf, und die Tests laufen in alphabetischer
Reihenfolge ihrer Namen, nicht in der Reihenfolge, in der du sie geschrieben hast. `test_not_text`
prüft, dass `word_count(5)` mit einem `AttributeError` fehlschlägt, weil eine Zahl kein `split`
hat: Ein Test darf auch festhalten, was eine Funktion bei falscher Eingabe tut.

unittest schreibt diesen Bericht in den **Fehlerkanal** (dorthin, wo Fehlermeldungen landen,
neben der normalen Ausgabe), und das Panel zeigt beides im selben Feld.

Die letzten beiden Zeilen starten die Tests. <DocLink doc="unittest.main" /> findet jede
`TestCase`-Klasse in der Datei und führt ihre Tests aus, und `verbosity=2` verlangt eine Zeile pro
Test. Die Abfrage `if __name__ == "__main__":` aus der Lektion über eigene Module sorgt dafür, dass
die Tests nicht laufen, wenn eine andere Datei diese importiert. Auf deinem eigenen Rechner legst du
die Tests in eine Datei wie `test_words.py` und startest sie wie jedes Programm, oder du startest im
Terminal `python -m unittest`, das die Dateien, deren Namen mit `test` beginnen, selbst findet. Ein
Paket namens
`pytest`, das du separat installierst, ist ebenfalls beliebt: Es kommt mit einfachen
`assert`-Anweisungen aus und schreibt einen ausführlicheren Bericht.

Jetzt siehst du, wie ein fehlschlagender Test aussieht. Setze den Rumpf von `word_count` zurück auf
die erste, fehlerhafte Version, `return text.count(" ") + 1`, und führe das Panel erneut aus.
Zwei Tests schlagen fehl, und zu jedem gibt unittest den Test, die Zeile und den Vergleich aus:
`AssertionError: 1 != 0` für den leeren Text und `AssertionError: 3 != 2` für `"a  b"`. Die letzte
Zeile ist `FAILED (failures=2)`. Du siehst alle Probleme auf einmal, mit den Werten, und weißt,
welche Funktion du reparieren musst.

<Predict code={examples.predict} output={'n=3 total=3\nn=5 total=8\ntotal * 2=16\n'}>

Die Schleife addiert zwei Zahlen, und `print` zeigt Werte so, wie es der nächste Abschnitt
beschreibt. Welche drei Zeilen werden ausgegeben?

</Predict>

## Debuggen: herausfinden, was nicht stimmt

Ein Test sagt dir, dass etwas nicht stimmt. Das Warum findest du mit einer Methode, nicht mit Glück:

1. **Lies den Traceback von unten.** Die letzte Zeile nennt die Art des Fehlers und seine
   Meldung, die Zeile darüber zeigt die Zeile deines Codes, die fehlgeschlagen ist. Fang dort an,
   nicht oben.
2. **Reproduziere es mit der kleinsten Eingabe.** Wenn eine Liste mit tausend Einträgen ein
   falsches Ergebnis liefert, such eine Liste mit zwei Einträgen, die es auch tut. Weniger Werte
   bedeuten weniger Stellen zum Nachsehen.
3. **Sieh dir die Werte an, rate nicht.** Setze ein `print` in den Code, das zeigt, was die Namen
   enthalten. Der f-String `f"{total=}"` (<DocLink doc="tutorial:f-strings" />) ist dafür gemacht:
   Er schreibt den Namen, ein Gleichheitszeichen und den Wert, du musst die Beschriftung nicht
   selbst tippen.
4. **Prüfe deine Annahmen.** Du glaubst, die Liste ist nie leer, die Schleife läuft dreimal, der
   Name enthält eine Zahl. Eine dieser Annahmen ist falsch, sonst würdest du nicht suchen. Prüfe
   jede einzelne, mit einem `print` oder einem `assert`.
5. **Erkläre den Code laut, Zeile für Zeile.** Erzähl jemandem oder einer Quietscheente auf deinem
   Schreibtisch, was jede Zeile tut. Wenn du es langsam sagst, liest du, was der Code tut, und
   nicht, was du meintest.

Hier eine Funktion, die den Durchschnitt einer Preisliste liefern soll. Für `[2, 4, 6]` sollte sie
`4.0` ergeben, tut es aber nicht:

<PythonPanel code={examples.debug} />

Die Ausgabe ist `i=1 total=4`, `i=2 total=10` und dann `3.3333333333333335`. Sieh dir die erste
Zeile an: Nach der ersten Runde ist `total` gleich `4`, nicht `2`. Die Schleife beginnt bei `i=1`,
der Preis an Position `0` wird also nie addiert. `range(1, len(prices))` müsste
`range(len(prices))` heißen. Ohne die `print`-Zeile könntest du lange auf den Code starren. Mit ihr
fällt die falsche Zahl sofort auf. Wenn du den Bug gefunden hast, lösche das `print` zum Debuggen
und behalte den Test.

Auf deinem eigenen Rechner gibt es für dieselbe Aufgabe ein Werkzeug, einen **Debugger**. Die
Funktion <DocLink doc="breakpoint" /> hält das Programm an dieser Zeile an und
öffnet <DocLink doc="lib:pdb" />, wo du Befehle tippst, um Namen anzusehen und Zeile für Zeile
weiterzugehen. Es wartet auf deine Eingabe, gehört also ins Terminal und nicht in dieses Panel.
Das Step-through in den anderen Lektionen macht dasselbe mit Bildern.

<TryThis>

- Ändere im letzten Panel `range(1, len(prices))` in `range(len(prices))` und führe es aus. Die
  Zeilen lauten jetzt `i=0 total=2`, `i=1 total=6` und `i=2 total=12`, und das Ergebnis ist `4.0`.
- Ersetze im unittest-Panel `len(text.split())` durch `text.count(" ") + 1` und führe es aus. Zwei
  Tests schlagen fehl, die letzte Zeile ist `FAILED (failures=2)`.
- Füge im unittest-Panel einen Test `test_one_word` hinzu, der `word_count("hello")` gegen `1`
  prüft. Der Bericht sagt jetzt `Ran 5 tests`.

</TryThis>

## Häufige Fehler

- **Nur den einfachen Fall testen.** Ein Test allein mit `"one two three"` besteht auch mit der
  fehlerhaften Funktion. Nimm den leeren Text, ein Wort und zusätzliche Leerzeichen dazu.
- **Die erwartete Antwort mit dem getesteten Code berechnen.**
  `assertEqual(word_count(text), word_count(text))` ist immer wahr. Schreib die Antwort, die du
  kennst, etwa `3`, direkt hin.
- **Ein Methodenname, der nicht mit `test` beginnt.** unittest übergeht ihn stillschweigend: Er
  läuft nie und schlägt nie fehl. Ist die Zahl bei `Ran 4 tests` kleiner als erwartet, sieh dir die
  Namen an.
- **`self` vergessen.** In einer Testmethode schreibst du `self.assertEqual(...)`, nicht
  `assertEqual(...)`.
- **Den Test ändern, bis er besteht.** Schlägt ein Test fehl, entscheide zuerst, ob die Funktion
  oder der Test falsch ist. Ändere nicht einfach den erwarteten Wert, damit er passt.
- **Debug-`print`-Aufrufe stehen lassen.** Entferne sie, wenn der Bug behoben ist.

**Merke:** Ein Test ruft deinen Code mit einer Eingabe auf, deren Antwort du kennst, und prüft das
Ergebnis: erst mit `assert`, dann mit `unittest`, wo jede `test_...`-Methode einer `TestCase`
einzeln läuft und `assertEqual` und `assertRaises` zeigen, was schiefging. Teste die Randfälle,
etwa leere Eingaben. Um einen Bug zu finden, lies den Traceback von unten, verkleinere die
Eingabe, sieh dir Werte mit `print(f"{x=}")` an und prüfe, was du angenommen hast.
