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

Python löst Exceptions aus, wenn es etwas nicht kann, etwa bei `int("two")`. Aber Python kann nicht
wissen, was für _dein_ Programm falsch ist: Nichts in der Sprache sagt, dass ein Alter nicht negativ
sein darf. Eine Funktion von dir kann solche schlechten Daten erkennen und das melden, indem sie selbst
eine Exception **auslöst** (englisch _raise_). Die Anweisung steht in <DocLink doc="reference:raise" />
und im Tutorial, <DocLink doc="tutorial:raising" />.

## raise

```python
raise ValueError("age cannot be negative")
```

Diese Zeile tut zwei Dinge. `ValueError("age cannot be negative")` erzeugt ein **Exception-Objekt**,
dieselbe Art von Objekt, die Python für seine eigenen Fehler erzeugt, mit dem Text als Meldung. Dann
beendet `raise` die Funktion sofort: Keine Zeile danach läuft, und Python sucht, was die Exception
behandelt. Die Funktion gibt keinen Wert zurück.

Die übliche Form ist eine Prüfung am Anfang einer Funktion:

```python
def check_age(age):
    if age < 0:
        raise ValueError("age cannot be negative")
    return age
```

Bei einem guten Alter ist das `if` nicht wahr, und die Funktion gibt das Alter wie gewohnt zurück.
Bei einem schlechten endet die Funktion bei `raise`, und das `return` wird nie erreicht.

## Wie die Exception wandert

Hier wandelt `read_age` Text in eine Zahl um und gibt sie an `check_age` weiter. Der Aufruf steht oben
in einer try-Anweisung. Drücke → oder **Abspielen**, beobachte die Frames und achte darauf, welche
Zeilen laufen.

<StepPlayer spec={specs.raise} trace={traces.traces.raise} />

Achte auf diese Schritte:

- Die beiden `def`-Anweisungen erzeugen die Funktionen, dann ruft Zeile 13 `read_age("-4")` auf, und
  `read_age` ruft `check_age` auf. Drei Frames liegen auf dem Stapel: `Global`, `read_age` und
  `check_age`.
- Zeile 3 löst `ValueError: age cannot be negative` aus. Das `ValueError`-Objekt entsteht, und die
  Funktion stoppt.
- `check_age()` fängt die Ausnahme `ValueError` nicht ab, also verschwindet ihr Frame. Sie geht in
  Zeile 9 in `read_age()` weiter, wo der Aufruf stand.
- `read_age()` fängt sie auch nicht ab: Ihr Frame verschwindet, und die Exception geht in Zeile 13 im
  `Global`-Frame weiter, wo der Aufruf stand.
- Hier wartet eine try-Anweisung. Python überspringt den Rest des Blocks und springt zu Zeile 14, der
  Zeile `except ValueError as error:`. Das `print` in Zeile 13 läuft nie, also wird kein Alter
  ausgegeben. Zeile 15 gibt `Problem: age cannot be negative` aus, Zeile 16 gibt `Done` aus.

Eine Exception bleibt also nicht in der Funktion, die sie ausgelöst hat. Sie geht an den Aufrufer
weiter, immer wieder, und jede Funktion auf dem Weg wird gestoppt, bis eine try-Anweisung mit
passendem `except` sie abfängt. Mit `as error` bekommst du das Objekt, und es auszugeben zeigt die
Meldung, die du geschrieben hast.

Führe dasselbe Programm selbst aus:

<PythonPanel code={examples.raise} />

## Wenn niemand sie abfängt

Nimm die try-Anweisung weg, und dieselbe Kette endet anders:

<PythonPanel code={examples.uncaught} />

Es wird nichts ausgegeben, auch nicht `Done`. Das Programm bricht mit diesem Traceback ab:

```text
Traceback (most recent call last):
  File "main.py", line 12, in <module>
    print(read_age("-4"))
          ~~~~~~~~^^^^^^
  File "main.py", line 9, in read_age
    return check_age(age)
  File "main.py", line 3, in check_age
    raise ValueError("age cannot be negative")
ValueError: age cannot be negative
```

Lies ihn von unten nach oben. Die letzte Zeile ist die Exception: ihre Art und deine Meldung. Der
`File`-Eintrag darüber zeigt die Zeile, die sie ausgelöst hat, hier Zeile 3 in `check_age`. Die
Einträge darüber sind der Rückweg: `check_age` wurde aus Zeile 9 in `read_age` aufgerufen, und
`read_age` aus Zeile 12 ganz oben im Programm (`<module>`). Die Markierungen `~~~^^^` zeigen, welcher
Teil der Zeile lief. Es ist derselbe Weg, den die Frames in der Schritt-Ansicht genommen haben, nur
in der anderen Richtung gelesen.

## Wo man sie abfängt

Eine try-Anweisung kann auf jeder Ebene dieses Wegs stehen. Setze sie dorthin, wo man etwas Sinnvolles
gegen das Problem tun kann. `check_age` kann das nicht entscheiden: Es weiß nicht, ob das Alter aus
einem Formular, einer Datei oder einem Tippfehler stammt. Der Code ganz oben weiß, dass er eine Eingabe
von jemandem liest, und kann eine Meldung ausgeben oder noch einmal fragen. Funktionen in der Mitte
lassen die Exception meist durch.

Manchmal will eine Funktion in der Mitte etwas tun und die Exception trotzdem weitergeben, zum Beispiel
eine Notiz ausgeben. Ein einzelnes `raise` in einem `except`-Block löst die gerade behandelte Exception
erneut aus:

<PythonPanel code={examples.reraise} />

Die Ausgabe ist `read_age: could not use -4`, dann `Problem: age cannot be negative`, dann `Done`. Die
Notiz kommt zuerst, von der Funktion in der Mitte, und die oberste Ebene bekommt denselben
`ValueError` mit derselben Meldung.

## Die Art wählen

Nimm die eingebaute Art, die sagt, was falsch ist. `ValueError` heißt: Der Typ passt, aber der Wert
nicht (ein negatives Alter). `TypeError` heißt: Der Wert hat den falschen Typ (Text, wo eine Zahl
gebraucht wird). Die vollständige Liste steht in <DocLink doc="exceptions" />, und ein Aufrufer kann
die beiden Arten verschieden behandeln:

<PythonPanel code={examples.kinds} />

`double(4)` ergibt `8`. `double(-1)` ist eine Zahl, aber eine schlechte, also löst es
einen <DocLink doc="ValueError" /> aus und gibt `bad value: number cannot be negative` aus. `double("7")` hat
den falschen Typ, also löst es einen <DocLink doc="TypeError" /> aus und gibt
`bad type: number must be an int or a float` aus. Eine Meldung, die sagt, was falsch war, hilft
jedem, der sie liest.

<Predict code={examples.predict} output={'tea\nProblem: no such item\nDone\n'}>

Die Schleife ruft `pick` zweimal auf, einmal mit Index `0` und einmal mit Index `5`. Welche Zeilen
werden ausgegeben?

</Predict>

<TryThis>

- Ändere im Panel mit dem Programm der Schritt-Ansicht `read_age("-4")` zu
  `read_age("30")`: Es wird keine Exception ausgelöst, also gibt das `print` `30` aus und danach
  `Done`.
- Ändere im selben Panel `ValueError` in der `raise`-Zeile zu `TypeError` und führe es aus: Das
  `except ValueError` passt nicht mehr, also behandelt niemand die Exception, und der Lauf endet mit
  `TypeError: age cannot be negative`.
- Lösche im Panel mit dem einzelnen `raise` die Zeile `raise` und führe es aus: Die Exception ist weg,
  `read_age` gibt `None` zurück, und die Ausgabe ist `read_age: could not use -4`, dann `None`, dann
  `Done`.

</TryThis>

## Häufige Fehler

- **Erwarten, dass Code nach `raise` läuft.** `raise` beendet die Funktion (oder den try-Block) sofort.
  Die Zeile darunter wird nie erreicht.
- **Vergessen, eine Meldung mitzugeben.** `raise ValueError` funktioniert auch (Python erzeugt das
  Objekt für dich), hat aber keine Meldung. Schreibe `raise ValueError("what was wrong")`, damit
  der Leser des Tracebacks Bescheid weiß.
- **In derselben Funktion auslösen und abfangen, ohne Not.** Wenn dieselbe Funktion, die auslöst, das
  Problem auch behandeln kann, ist ein einfaches `if` und `else` schlichter.
- **Zu früh abfangen.** Eine Funktion, die eine Exception abfängt, eine Notiz ausgibt und weitermacht,
  kann das Problem vor ihrem Aufrufer verstecken, der dann mit einem fehlenden Ergebnis weiterarbeitet
  (wie dem `None` oben). Soll der Aufrufer es erfahren, gib es mit einem einzelnen `raise` weiter.
- **`raise` ohne try-Anweisung schreiben und sich über den Abbruch wundern.** Genau das ist sein Zweck:
  Ohne passendes `except` endet das Programm mit einem Traceback.

**Merke:** `raise ValueError("message")` erzeugt eine Exception und beendet die Funktion sofort; die
Exception geht an den Aufrufer weiter, immer wieder, bis ein passendes `except` sie abfängt oder das
Programm mit einem Traceback stoppt, den du von unten nach oben liest. Fange dort ab, wo man etwas
Sinnvolles tun kann, gib sie nach einer Notiz mit einem einzelnen `raise` weiter und wähle die passende
Art: `ValueError` für einen schlechten Wert, `TypeError` für einen falschen Typ.
