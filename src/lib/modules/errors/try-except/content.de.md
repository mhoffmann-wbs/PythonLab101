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

Eine Café-Kasse fragt "How many cups?", und ein Kunde tippt `two`. Das Programm kann `two` nicht in eine
Zahl verwandeln und bricht ohne Hilfe mit einem Fehler ab. Manche Fehler sind keine Bugs in deinem
Programm, sondern Dinge, die von außen kommen: Menschen tippen, was sie wollen. Für solche Fälle kannst
du vorher festlegen, was stattdessen passieren soll. Das nennt man eine Exception **behandeln** (oder
**abfangen**). Die Idee steht in <DocLink doc="tutorial:handling-exceptions" />.

## try und except

Eine **try-Anweisung** hat zwei Teile:

```python
try:
    count = int(text)
except ValueError:
    print("That is not a whole number.")
```

- Der **try-Block** (die eingerückten Zeilen unter `try:`) läuft zuerst, Zeile für Zeile wie gewohnt.
- Löst eine Zeile darin einen `ValueError` aus (eine Art von Exception, siehe <DocLink doc="ValueError" />),
  **überspringt Python den Rest des try-Blocks** und führt den **except-Block** aus, die eingerückten
  Zeilen unter `except ValueError:`. Danach geht das Programm hinter der ganzen Anweisung weiter.
- Geht nichts schief, wird der except-Block **übersprungen** und das Programm geht dahinter weiter.

Die Wörter `try` und `except` sind in <DocLink doc="reference:try" /> beschrieben.

## Das Programm verlässt den try-Block

Drücke → oder **Abspielen**. Das Programm fragt nach der Zahl der Tassen, und `two` wird getippt. Achte
darauf, wohin das ▶ nach Zeile 4 geht.

<StepPlayer spec={specs.count} trace={traces.traces.count} />

Achte auf diese Schritte:

- `input` gibt die Eingabeaufforderung aus und nimmt `two`, also zeigt `text` auf `'two'`. Die Zeile
  `try:` selbst tut nichts, das ▶ geht direkt in den try-Block.
- Zeile 4, `count = int(text)`, scheitert: Der Schritt sagt, dass Zeile 4
  `ValueError: invalid literal for int() with base 10: 'two'` auslöst. `count` bekommt nie einen Wert,
  wie du im Frame `Global` siehst.
- Weil die Exception **abgefangen** wird, bricht das Programm nicht ab. Das ▶ besucht Zeile 5 nie:
  Sie wird übersprungen, also wird `Total:` nicht ausgegeben. Es springt zur Zeile `except ValueError:`
  und von dort in Zeile 7.
- Zeile 7 gibt `That is not a whole number.` aus, und Zeile 8, hinter der try-Anweisung, gibt `Thanks` aus.

Wird stattdessen `2` getippt, klappt Zeile 4, Zeile 5 gibt `Total: 5.0` aus, der except-Block wird
übersprungen und Zeile 8 gibt `Thanks` aus.

## Die Meldung und mehrere Arten von Fehlern

`except ValueError as error:` gibt der Exception im except-Block einen Namen, hier `error`. Gibst du ihn
aus, siehst du ihre **Meldung**, den Text nach dem Doppelpunkt in einem Traceback. Eine try-Anweisung
kann mehrere except-Blöcke haben, einen pro Art von Exception, und Python führt den ersten aus, der
passt. Dieses Panel teilt eine Rechnung:

<PythonPanel code={examples.several} />

Führe es dreimal aus. Mit `4` gibt es `Each pays 3.0` und `Done` aus. Mit `two` gibt es
`Problem: invalid literal for int() with base 10: 'two'` aus, die Meldung des `ValueError`. Mit `0` gibt es
kein Textproblem, aber `price / people` löst einen <DocLink doc="ZeroDivisionError" /> aus, also gibt der
zweite Block `Nobody to share with.` aus. Nach allen dreien wird `Done` ausgegeben.

Brauchen zwei Arten von Problemen dieselbe Reaktion, schreibst du ihre Namen als Tupel in runde Klammern:

<PythonPanel code={examples.pair} />

Mit `two` und mit `0` ist die Ausgabe gleich, `Please type a whole number above zero.`, danach `Done`.

## Nur die genannte Art wird abgefangen

Ein except-Block fängt nur die Arten ab, die er nennt. Alles andere wird nicht behandelt und stoppt das
Programm wie immer. In diesem Panel ist nur `ValueError` genannt:

<PythonPanel code={examples.notCaught} />

`two` wird behandelt. Mit `0` aber ist der `ZeroDivisionError` nicht genannt, also bricht das Programm
mit `ZeroDivisionError: division by zero` ab, und `Done` wird nie ausgegeben.

Deshalb sollte der try-Block auch **klein** sein: Schreibe nur die Zeilen hinein, die auf die erwartete
Art scheitern können. Je mehr Zeilen er enthält, desto eher versteckt ein except-Block einen Fehler,
mit dem du nicht gerechnet hast, etwa einen Tippfehler, der ebenfalls ein Fehler ist. Und nenne die Art
von Fehler, die du erwartest, statt alles abzufangen: So zeigen sich echte Bugs weiterhin.

## Um Verzeihung bitten oder erst schauen

Python-Programmierer haben zwei Namen für zwei Stile. **LBYL** ("look before you leap", erst schauen,
dann springen) prüft zuerst: `if text.isdigit():` und erst dann umwandeln. **EAFP** ("it is easier to
ask forgiveness than permission", um Verzeihung bitten ist leichter als um Erlaubnis) probiert einfach
und behandelt das Scheitern: `try:` und `except ValueError:`. Beide stehen im Glossar der
Python-Dokumentation, <DocLink doc="glossary:lbyl" /> und <DocLink doc="glossary:eafp" />.

<PythonPanel code={examples.look} />

Das klappt für `2` und für `two`, aber `isdigit` (<DocLink doc="str.isdigit" />) ist ein strengerer Test
als `int` selbst: `"-3".isdigit()` ist `False`, obwohl `int("-3")` den Wert `-3` ergibt. Die Prüfung muss
jede Regel der Umwandlung kennen, die try-Anweisung lässt <DocLink doc="int" /> entscheiden. Bei
Eingaben von Menschen nimmt Python-Code meist den zweiten Weg.

<Predict code={examples.predict} output={'skipped x\nskipped 2.5\n14\n'}>

Eine Schleife wandelt vier Texte um und addiert sie. Welche Zeilen werden ausgegeben, und wie groß ist
die Summe am Ende?

</Predict>

<TryThis>

- Lösche im Rechnungs-Panel (dem ersten) die beiden Zeilen `except ZeroDivisionError:` und
  `print("Nobody to share with.")`, führe es aus und tippe `0`: Der Lauf bricht mit
  `ZeroDivisionError: division by zero` ab, weil diese Art von Fehler nirgends mehr genannt wird.
- Ändere im selben Panel, mit den wieder eingefügten Zeilen, `print("Problem:", error)` zu
  `print("Problem:", error, "!")` und tippe `abc`. Die Meldung endet jetzt auf `'abc' !`.

</TryThis>

## Häufige Fehler

- **Zu viel in den try-Block schreiben.** Steht das ganze Programm in `try:`, sieht jeder Fehler gleich
  aus. Schreibe nur die Zeile hinein, die scheitern kann, und was von ihrem Ergebnis abhängt.
- **Das Ergebnis nach einem gescheiterten try benutzen.** In der Schritt-Ansicht bekam `count` nie
  einen Wert. Eine Zeile hinter der try-Anweisung, die `count` liest, bricht mit
  `NameError: name 'count' is not defined` ab. Sorge entweder dafür, dass `count` nach dem Scheitern einen
  Wert hat, oder lass alles, was ihn braucht, im try-Block.
- **Die falsche Art von Fehler nennen.** `except ValueError:` fängt keinen `ZeroDivisionError` ab. Das
  Programm bricht ab, als gäbe es die try-Anweisung nicht.
- **Doppelpunkt oder Einrückung vergessen.** `except ValueError` ohne Doppelpunkt ist ein
  Syntaxfehler, und eine except-Zeile, die nicht so weit eingerückt ist wie ihr `try:`, ist
  ein <DocLink doc="IndentationError" />.

Das Behandeln ist nur die halbe Geschichte. Kapitel 13 zeigt, wie du selbst eine Exception auslöst und
wie eine try-Anweisung auch `else`- und `finally`-Teile haben kann. Für den Moment brauchst du nur
`try` und `except`.

**Merke:** `try:` führt einen Block aus, und löst er die hinter `except` genannte Exception aus, wird der Rest des
Blocks übersprungen, der except-Block läuft, und das Programm geht hinter der Anweisung weiter. `as error`
gibt dir die Meldung. Mehrere except-Blöcke oder ein Tupel von Namen decken mehrere Arten ab, und jede nicht genannte
Art stoppt das Programm trotzdem. Halte den try-Block klein.
