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

Eine Tierhandlung sortiert ihre Tiere: Ein Goldfisch ist eine Art Fisch, ein Fisch ist eine Art Tier.
Steht auf einem Schild „Tiere werden um 9 gefüttert“, gilt das auch für den Goldfisch. Fehlertypen
sind genauso sortiert. Ein `ZeroDivisionError` ist eine Art `ArithmeticError`, und ein
`ArithmeticError` ist eine Art `Exception`. Eine `except`-Klausel, die einen Typ nennt, fängt diesen
Typ **und jede Art davon**. Den ganzen Baum zeigt <DocLink doc="exceptions:hierarchy" />.

## Der Teil des Baums, dem du begegnest

Jede Zeile ist eine Art der Zeile darüber, die eine Stufe weniger eingerückt ist:

- `BaseException`: die Spitze, jeder Fehlertyp ist eine Art davon.
  - `KeyboardInterrupt`: wird ausgelöst, wenn jemand das Programm mit Strg+C stoppt.
  - `Exception`: die Familie der gewöhnlichen Fehler, fast alle übrigen.
    - `ArithmeticError`: eine Rechnung ging schief.
      - `ZeroDivisionError`
    - `LookupError`: ein Nachschlagen fand nichts.
      - `IndexError`: eine Listenposition, die es nicht gibt.
      - `KeyError`: ein Dictionary-Schlüssel, den es nicht gibt.
    - `NameError`: ein Name, dem nie ein Wert gegeben wurde.
    - `TypeError`
    - `ValueError`
    - `AssertionError`

Die Dokumentation beschreibt die Spitze unter <DocLink doc="BaseException" /> und die gewöhnlichen Fehler unter <DocLink doc="Exception" />. Beachte, dass <DocLink doc="KeyboardInterrupt" /> **nicht** unter `Exception` steht: Es ist kein Fehler in deinem Programm, sondern du bittest es, aufzuhören. Auch die beiden Familien haben Seiten, siehe <DocLink doc="ArithmeticError" /> und <DocLink doc="LookupError" />.

## Eine Klausel für eine ganze Familie

`IndexError` und `KeyError` sind beide Arten von `LookupError`. Ein einziges `except LookupError:`
fängt also einen fehlenden Dictionary-Schlüssel und eine fehlende Listenposition gleichermaßen.
Drücke → oder **Abspielen**.

<StepPlayer spec={specs.lookups} trace={traces.traces.lookups} />

Achte auf diese Schritte:

- Zeile 4 löst `KeyError: 'coffee'` aus: Das Dictionary hat diesen Schlüssel nicht. Der nächste
  Schritt springt direkt zur `except`-Zeile, und das `print` aus Zeile 4 gibt nie etwas aus.
- `except LookupError as error:` passt, weil ein `KeyError` eine Art `LookupError` ist. Der Teil
  `as error` gibt dem gefangenen Fehler einen Namen. Im Speicher zeigt `error` jetzt auf ein Objekt,
  das den Fehler enthält: einen `KeyError`.
- `type(error).__name__` ist der Typ des Fehlers und dann der Name dieses Typs als Text. Die
  Ausgabezeile lautet `caught KeyError`.
- Nach dem `except`-Block ist `error` aus den Variablen verschwunden. Python entfernt diesen Namen,
  wenn der Block endet.
- Das zweite Nachschlagen löst `IndexError: list index out of range` aus. Dieselbe Klausel fängt
  ihn, und die Ausgabezeile lautet `caught IndexError`.

## Die erste passende Klausel gewinnt

Python prüft die `except`-Klauseln von oben nach unten und führt die **erste** aus, die passt, den
Rest überspringt es. Steht eine allgemeine Klausel zuerst, passt sie auf jeden Fehler, und die
spezifische Klausel darunter wird nie erreicht. Python warnt davor nicht. Führe es aus:

<PythonPanel code={examples.wrongOrder} />

Die Ausgabe ist `something went wrong`, obwohl die zweite Klausel genau für diesen Fehler
geschrieben wurde. Setze die spezifische Klausel zuerst und die allgemeine zuletzt, dann landet
jeder Fehler bei der am besten passenden Klausel:

<PythonPanel code={examples.rightOrder} />

Jetzt lautet die Ausgabe `division by zero`.

<Predict code={examples.predict} output={'lookup\n'}>

Im `try`-Teil wird ein `KeyError` ausgelöst. Drei `except`-Klauseln stehen in dieser Reihenfolge:
`IndexError`, `LookupError`, `KeyError`. Welche läuft, und was gibt das Programm aus?

</Predict>

## `Exception` als letzter Ausweg

`except Exception as error:` fängt fast alles, deshalb gehört es **ans Ende**, hinter die
spezifischen Klauseln, als Sicherheitsnetz. Um zu sehen, was gefangen wurde, gib den Typnamen des
Fehlers aus:

<PythonPanel code={examples.lastResort} />

Die Ausgabe ist `2.0`, dann `zero`, dann `other: TypeError`. `8 / "x"` ist ein `TypeError`, keine
frühere Klausel passt, also nimmt ihn die letzte. `type(error)` ist der Typ des gefangenen
Fehlers, und `__name__` ist der Name dieses Typs als Text (siehe <DocLink doc="type" />).

Um zu fragen, ob ein Fehler eine Art eines Typs ist, nutze <DocLink doc="isinstance" />.
`isinstance(error, LookupError)` ist `True` für einen `KeyError` und für einen `IndexError`.

<PythonPanel code={examples.kind} />

Die Ausgabe ist `True`, `True`, `False`: Ein `IndexError` ist ein `IndexError` und ein
`LookupError`, aber kein `KeyError`.

## Warum ein weites Fangen Fehler versteckt

Ein weites Netz fängt auch deine eigenen Fehler. Hier ist `prise` ein Tippfehler für `price`:

<PythonPanel code={examples.typo} />

Die Ausgabe ist `skipped 2.5`, `skipped 3.0`, `total: 0`. Das Programm lief bis zum Ende und gab
eine falsche Summe aus, und nichts sagte dir, warum. Ohne das `try` stoppt derselbe Tippfehler den
Lauf mit `NameError: name 'prise' is not defined. Did you mean: 'price'?`, was sofort auf das
Problem zeigt (<DocLink doc="NameError" />). Ein Fehler ist leichter zu finden, wenn das Programm
laut scheitert.

Ein **nacktes** `except:` (ohne Typ) ist noch weiter: Es fängt auch `KeyboardInterrupt`, sodass
Strg+C das Programm nicht mehr stoppt. Eine gute Regel: Fange den spezifischen Typ, den du
erwartest, und nutze `Exception` nur als letzte Klausel. Fehler selbst auszulösen kommt später, im
Kapitel über eigene Fehler.

<TryThis>

- Klicke in der Schritt-Ansicht auf **Code bearbeiten** und ersetze beide `LookupError` durch
  `KeyError`. Das erste Nachschlagen wird weiter gefangen, dann stoppt der Lauf mit
  `IndexError: list index out of range`: Ein `IndexError` ist keine Art `KeyError`.
- Vertausche im ersten der beiden Reihenfolge-Felder (dem, das `something went wrong` ausgibt) die
  beiden `except`-Klauseln, sodass `ZeroDivisionError` zuerst steht. Die Ausgabe wird
  `division by zero`.

</TryThis>

## Häufige Fehler

- **Eine allgemeine Klausel zuerst.** `except Exception:` über `except ZeroDivisionError:` versteckt
  die spezifische Klausel für immer. Ordne die Klauseln vom Speziellen zum Allgemeinen.
- **Alles fangen, „um sicher zu gehen“.** `except Exception:` um ein ganzes Programm schluckt auch
  Tippfehler wie einen `NameError`, und der Fehler bleibt. Umschließe nur die Zeile, die
  scheitern kann, und nenne den erwarteten Typ.
- **Ein nacktes `except:`.** Es fängt sogar `KeyboardInterrupt`, sodass Strg+C das Programm nicht
  mehr stoppen kann.
- **Erwarten, dass `except IndexError` einen `KeyError` fängt.** Die beiden sind Geschwister unter
  `LookupError`, nicht Eltern und Kind. Fange `LookupError`, um beide abzudecken.

**Merke:** Fehlertypen bilden einen Baum: `ZeroDivisionError` steht unter `ArithmeticError`,
`IndexError` und `KeyError` unter `LookupError`, fast alles unter `Exception`, und `BaseException`
ist die Spitze. Eine `except`-Klausel fängt ihren Typ und alle Arten davon, die erste passende
Klausel gewinnt (spezifisch zuerst, `Exception` zuletzt), und ein zu weites Fangen versteckt Fehler.
