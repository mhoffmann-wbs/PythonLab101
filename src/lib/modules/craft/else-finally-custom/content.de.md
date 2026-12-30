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

Eine try-Anweisung kann mehr als "versuche dies, behandle sonst das". Sie kann auch festlegen, was passiert,
**wenn nichts schiefgegangen ist**, und was **in jedem Fall** passiert. Danach kannst du eigene Arten von Fehlern
schreiben, damit ein Problem in deinem Programm einen Namen hat, der sagt, was es ist. Die ganze Anweisung steht in
den Seiten <DocLink doc="reference:try" /> und <DocLink doc="tutorial:cleanup" />.

## Vier Blöcke

```python
try:
    ...    # the code that may fail
except ValueError:
    ...    # runs if the try block raised a ValueError
else:
    ...    # runs if the try block raised nothing
finally:
    ...    # runs always
```

- `else` steht hinter allen `except`-Blöcken. Es enthält Code, der **das Ergebnis des try-Blocks braucht**, den du aber
  nicht absichern willst: Scheitert eine Zeile im `else`-Block, fangen die `except`-Blöcke darüber den Fehler **nicht**
  ab, du versteckst also keinen Fehler, mit dem du nicht gerechnet hast.
- `finally` läuft in jedem Fall, als Letztes. Nimm es für das, was immer geschehen muss, etwa eine Abschlusszeile
  auszugeben oder etwas zurückzulegen.
- Beide sind optional. Ein `try` braucht mindestens ein `except` oder ein `finally`, und `else` braucht ein `except`.

## Welche Blöcke laufen

Drücke → oder **Abspielen**. Die Funktion wird zweimal aufgerufen, zuerst mit `"4"`, dann mit `"x"`. Achte darauf,
welche der Zeilen 5, 7 und 9 das ▶ besucht.

<StepPlayer spec={specs.order} trace={traces.traces.order} />

Achte auf diese Schritte:

- `check("4")`: Zeile 3 klappt, `number` zeigt auf `4`. Es gibt keine Exception, also überspringt das ▶ den
  `except`-Block und führt den `else`-Block aus: Zeile 7 gibt `got 4` aus. Dann läuft `finally`, Zeile 9 gibt
  `done with 4` aus, und die Funktion kehrt zurück.
- `check("x")`: Zeile 3 löst einen `ValueError` aus. Der Schritt sagt, dass Python den Rest des Blocks überspringt und
  zum `except`-Block springt, Zeile 5 gibt `not a number` aus. Zeile 7, der `else`-Block, wird **nie besucht**.
- `finally` läuft wieder: Zeile 9 gibt `done with x` aus. `number` wurde in diesem Aufruf nie angelegt, wie du im Frame
  siehst.

Die drei Fälle auf einen Blick:

| Fall                              | try    | except       | else         | finally |
| --------------------------------- | ------ | ------------ | ------------ | ------- |
| kein Fehler                       | läuft  | übersprungen | läuft        | läuft   |
| Fehler, der abgefangen wird       | stoppt | läuft        | übersprungen | läuft   |
| Fehler, der nicht abgefangen wird | stoppt | übersprungen | übersprungen | läuft   |

Im letzten Fall geht der Fehler weiter an den Aufrufer (und stoppt das Programm, wenn nichts ihn abfängt), aber vorher läuft der `finally`-Block.

## finally läuft immer

<PythonPanel code={examples.uncaught} />

Der `except`-Block nennt nur `ValueError`, aber `10 / 0` löst einen <DocLink doc="ZeroDivisionError" /> aus. Niemand
fängt ihn ab, also stoppt das Programm mit `ZeroDivisionError: division by zero`. Vorher gibt der `finally`-Block
`cleaning up` aus. Die letzte Zeile wird nie ausgegeben.

`finally` läuft sogar, wenn die Funktion mitten im `try` mit `return` **zurückkehrt**. Diese Funktion kehrt an zwei
Stellen zurück, und jedes Mal hat `finally` das letzte Wort:

<PythonPanel code={examples.divide} />

`divide(6, 3)` gibt `division worked` aus, dann wird das `return result` zurückgehalten, während `finally` `finally runs`
ausgibt, und erst danach kommt `2.0` beim `print`-Aufruf an. `divide(1, 0)` gibt `cannot divide by zero` aus, dann
`finally runs`, dann `None`.

Am häufigsten dient `finally` zum Aufräumen: eine Verbindung schließen, etwas zurücklegen. Für Dateien gibt es einen
kürzeren Weg, den du schon kennst, die `with`-Anweisung, die aufräumt, was auch geschieht (<DocLink doc="reference:with" />).

## Eigene Exceptions

Bisher kam jeder Fehler von Python. Du kannst eigene machen: Schreibe eine Klasse, die von `Exception` **erbt**
(siehe <DocLink doc="Exception" /> und <DocLink doc="tutorial:user-exceptions" />). Der Rumpf kann nur ein Docstring
sein, ein Text in dreifachen Anführungszeichen, der sagt, wofür die Klasse da ist (oder die Zeile `pass`).

```python
class OutOfStockError(Exception):
    """The item is sold out."""
```

Du löst sie wie jeden anderen Fehler mit einer Meldung aus, und `except OutOfStockError as error:` fängt sie über ihren
Namen ab. Wozu der Aufwand, es gibt doch `ValueError`? Der Name sagt dem Leser, was schiefging, und ein Aufrufer kann genau
deine Art von Problem abfangen und sonst nichts.

Klassen können voneinander erben, und die Exception-Hierarchie ist so gebaut. Du kannst also einen kleinen eigenen
Baum anlegen: eine Basisklasse `ShopError` und `OutOfStockError` als eine Art davon. Ein `except ShopError` fängt dann
beide ab, ein `except OutOfStockError` nur die engere, genau wie bei `LookupError` und `KeyError`. Die Vererbung selbst
steht in <DocLink doc="tutorial:inheritance" />.

<PythonPanel code={examples.shop} />

Die Schleife verkauft drei Dinge. `tea` klappt und gibt `sold tea` aus. Bei `cake` ist der Bestand 0, also löst `sell`
einen `OutOfStockError` aus, und das erste `except` gibt `sorry, cake is sold out` aus. `soup` steht nicht im Dictionary:
`sell` löst einen einfachen `ShopError` aus, auf den das erste `except` nicht passt (ein `ShopError` ist keine Art von
`OutOfStockError`), also gibt das zweite `problem: we do not sell soup` aus. Der engere Block steht zuerst: Python führt
den ersten aus, der passt.

Fängt niemand deine Exception ab, zeigt der Traceback ihren Namen wie bei jedem anderen Fehler:
`OutOfStockError: cake is sold out`.

<Predict code={examples.predict} output={'ok tea\nnext\nOutOfStockError cake\nnext\n'}>

Welche Zeilen werden ausgegeben? Überlege, was `type(error).__name__` liefert, und denke an den `finally`-Block.

</Predict>

<TryThis>

- Ändere im `divide`-Panel die letzte Zeile zu `print(divide(1, "a"))`. Es wird ein `TypeError` ausgelöst, den der
  `except`-Block nicht nennt. `finally runs` wird ausgegeben, bevor der Lauf mit einem `TypeError` abbricht.
- Vertausche im `shop`-Panel die beiden `except`-Blöcke, sodass `except ShopError` zuerst steht. Führe es aus: `cake` gibt
  jetzt `problem: cake is sold out` aus, denn jeder `OutOfStockError` ist auch ein `ShopError`, und der erste passende
  Block gewinnt.

</TryThis>

## Ein Fehler aus einem anderen: `raise … from`

Fehlt in einem Laden ein Preis, ist das ein `KeyError` aus dem Dictionary. Ein Aufrufer soll aber
nicht wissen müssen, dass die Preise in einem Dictionary liegen; er soll einen `ShopError` bekommen,
den er abfangen kann. Also fängst du den `KeyError` ab und löst stattdessen deinen eigenen Fehler aus.
Schreib `from error` dahinter: So bleibt der ursprüngliche Fehler als **Ursache** (cause) des neuen
erhalten.

<PythonPanel code={examples.priceOf} />

Das Programm gibt `2.5` aus und bricht dann mit **zwei** Tracebacks ab. Der erste endet mit
`KeyError: 'cake'`, dem Fehler, der wirklich passiert ist, in Zeile 10. Dann kommt die Zeile
`The above exception was the direct cause of the following exception:` (die obige Exception war die
direkte Ursache der folgenden), und der zweite Traceback endet mit `ShopError: no price for cake`. Der
Aufrufer sieht deinen Fehler, und wer den Traceback liest, sieht trotzdem, woher er kommt. Das ist
in <DocLink doc="tutorial:exception-chaining" /> und <DocLink doc="reference:raise" /> beschrieben.

Ohne `from error` zeigt Python ebenfalls beide Tracebacks, verbindet sie aber mit
`During handling of the above exception, another exception occurred:` (während der Behandlung trat
eine weitere Exception auf). Das liest sich wie ein zweites Missgeschick im `except`-Block; `from`
sagt, dass der neue Fehler Absicht ist. Mit `from None` wird nur dein Fehler gezeigt, und der
`KeyError` bleibt verborgen.

## Häufige Fehler

- **Code in `try`, der in `else` gehört.** Die Zeile, die das Ergebnis benutzt, gehört in `else`, damit ihre eigenen
  Fehler nicht mit dem erwarteten verwechselt werden.
- **Code in `finally`, der nur bei Erfolg laufen soll.** `finally` läuft auch nach einem Fehler. Eine Zeile wie
  "saved" gehört in `else`.
- **`return` in `finally`.** Es ersetzt, was der `try`-Block getan hat: sein Ergebnis und sogar einen
  Fehler. Im Feld nach dieser Liste löst `save` einen `ValueError` aus und gibt trotzdem `'saved'` zurück; der Fehler
  ist spurlos verschwunden. Python 3.14 warnt, bevor das Programm läuft:
  `SyntaxWarning: 'return' in a 'finally' block`. Halte `return` (und `break`) aus `finally` heraus.
- **Die Basisklasse vergessen.** `class OutOfStockError:` ohne `Exception` lässt sich anlegen, aber
  `raise OutOfStockError("cake")` scheitert mit `TypeError: OutOfStockError() takes no arguments`, ein bloßes `raise OutOfStockError` mit `TypeError: exceptions must derive from BaseException`.
- **Von `BaseException` erben oder überall `Exception` abfangen.** Erbe von `Exception`, und fange die engste Klasse ab,
  die passt.

<PythonPanel code={examples.finallyReturn} />

**Merke:** `try` läuft zuerst, `except` läuft, wenn der genannte Fehler ausgelöst wurde, `else` läuft nur, wenn nichts
ausgelöst wurde, und `finally` läuft immer, auch bei einem Fehler, den niemand abfängt, und auch wenn der `try`-Block
zurückkehrt. Eine eigene Exception ist eine Klasse, die von `Exception` (oder von deiner eigenen Basisklasse) erbt, und
Aufrufer fangen sie über den Namen ab. `raise MyError(...) from error` macht aus einem Fehler einen anderen und
behält den ersten als Ursache.
