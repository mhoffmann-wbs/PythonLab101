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

Ein Produktcode wie `KB-4711-X` ist kein einzelner Klumpen: Die ersten beiden Buchstaben sagen, in
welches Regal er gehört, die Ziffern sind die Artikelnummer, der letzte Buchstabe ist eine Größe.
Um diese Teile zu lesen, musst du in den Text hineingreifen. Du weißt schon, dass ein Stück Text
ein **String** ist (Typ `str`, siehe <DocLink doc="tutorial:strings" />) und wie du ihn mit seinen
Anführungszeichen und Escape-Sequenzen schreibst (siehe das Kapitel über Werte). Dieses Modul
schaut sich an, woraus ein String besteht: aus einer Reihe von **Zeichen**, eines nach dem anderen,
etwa Buchstaben, Ziffern, Leerzeichen und Bindestriche. Eine Reihe von Dingen in fester Ordnung
nennt Python eine **Sequenz** (<DocLink doc="types:sequence" />), und ein String ist eine.

## Zählen, indizieren, schneiden

`len(code)` zählt die Zeichen (<DocLink doc="len" />). Jedes Zeichen hat eine Position, seinen
**Index**, und Python beginnt bei **0** zu zählen: In `KB-4711-X` hat das `K` den Index `0`, das `B`
den Index `1`, und das letzte der neun Zeichen hat den Index `8`. Eckige Klammern mit einem Index
wählen dieses Zeichen: `code[0]`. Ein **negativer Index** zählt vom Ende: `code[-1]` ist das letzte
Zeichen, `code[-2]` das davor.

Ein **Slice** (Ausschnitt) nimmt ein ganzes Stück. `code[3:7]` heißt „ab Index 3 bis **ausschließlich**
Index 7“, ergibt also die Zeichen mit den Indizes 3, 4, 5 und 6. Lässt du den Start weg, beginnt der
Slice beim ersten Zeichen, lässt du das Ende weg, läuft er bis zum Schluss. Eine dritte Zahl ist die
**Schrittweite**: `[start:stop:step]`. Eine Schrittweite von `-1` läuft rückwärts, also ist `code[::-1]`
der ganze String umgekehrt. Die Klammern beschreiben die Seiten <DocLink doc="reference:subscriptions" /> und
siehe <DocLink doc="reference:slicings" />.

Das Wort `in` fragt, ob ein kleineres Stück Text, ein **Teilstring**, in einem String vorkommt. Es
gibt `True` oder `False` (<DocLink doc="reference:membership" />).

<PythonPanel code={examples.code} />

Die neun Zeichen ergeben `9`. Dann kommen `K B`, dann `X -` (das letzte Zeichen, dann das davor),
dann `4711` (die Indizes 3 bis 6), dann `KB X` (`code[:2]` sind die ersten zwei Zeichen, `code[8:]`
beginnt beim letzten), dann der umgekehrte Code `X-1174-BK` und zuletzt `True False`: `"4711"` ist Teil
des Codes, `"4712"` nicht.

Ein Slice schlägt nie fehl: Gehen die Zahlen über die Enden hinaus, schneidet Python an den Enden, und
liegt der Start nicht vor dem Ende, bekommst du den leeren String `""`. `code[3:100]` ist `4711-X`.

## Strings zusammensetzen und durchlaufen

`+` klebt zwei Strings zu einem neuen zusammen, und `*` mit einer ganzen Zahl wiederholt einen String:
`"ab" * 3` ist `ababab`. Eine `for`-Schleife kann einen String direkt durchlaufen. Sie läuft dann einmal
pro Zeichen, und die Schleifenvariable hält nacheinander dieses Zeichen: `for ch in word:`. `ch` ist
hier nur ein Name für „das aktuelle Zeichen“, du kannst auch einen anderen wählen.

<PythonPanel code={examples.build} />

Die erste Zeile gibt die Initialen `GH` aus, dann `Grace Hopper` und zehn Bindestriche. Die Schleife
gibt `c`, `a`, `t` aus, jedes in einer eigenen Zeile. Die letzte Schleife zählt mit einem Zähler, wie im
Kapitel über Schleifen, die Vokale in `banana` und gibt `3` aus.

## Ein String ändert sich nie: er wird ersetzt

Du kannst kein Zeichen eines Strings ändern. `word[0] = "J"` bricht mit
`TypeError: 'str' object does not support item assignment` ab. Ein String ist **unveränderlich**
(englisch **immutable**, <DocLink doc="glossary:immutable" />): einmal erzeugt, bleibt er, wie er ist.
Für einen „anderen“ String baust du einen neuen und lässt den Namen darauf zeigen. Drücke → oder
**Abspielen**. Hier ist jeder Wert als Objekt gezeichnet, sodass du die Strings siehst.

<StepPlayer spec={specs.greeting} trace={traces.traces.greeting} />

Achte auf diese Schritte:

- `greeting = "hello"` erzeugt ein String-Objekt, `'hello'`. `old = greeting` gibt ihm einen zweiten
  Namen: weiterhin ein Objekt.
- `first = greeting[0]` erzeugt einen neuen String aus einem Zeichen, `'h'`.
- `greeting = "J" + greeting[1:]` baut einen **neuen** String, `'Jello'`. Der Name `greeting` wandert
  dorthin, während `old` weiter auf `'hello'` zeigt. Der erste String wurde nicht angetastet.
- Die `print`-Zeile zeigt `Jello hello`: zwei Namen, zwei verschiedene Strings.
- `last = greeting[-1]` ist `'o'`, `len(greeting)` ist die Zahl `5`, und `first + last` baut `'ho'`.
  Die letzte Zeile gibt `ho 5` aus.

Die Schritt-Ansicht zeigt die Strings, die am Ende einen Namen haben. Die kurzen Zwischenstücke
(etwa `"J"` und der Slice) sind sofort verbraucht und werden nicht gezeichnet.

<Predict code={examples.predict} output={"desserts\ntre\nsed\n"}>

Drei Zeilen geben Stücke von `"stressed"` aus. Was gibt jede Zeile aus?

</Predict>

<TryThis>

- Klicke auf **Code bearbeiten**, ersetze die Zeile `greeting = "J" + greeting[1:]` durch
  `greeting[0] = "J"` und gehe noch einmal durch. Der Lauf bricht in dieser Zeile mit dem `TypeError`
  von oben ab.
- Klicke auf **Code bearbeiten** und füge `print(greeting[5])` als letzte Zeile an. Der Lauf bricht mit
  `IndexError: string index out of range` ab, weil `'Jello'` die Indizes 0 bis 4 hat.

</TryThis>

## Häufige Fehler

- **Ab 1 zählen.** `code[1]` ist das **zweite** Zeichen, `B`. Das erste ist `code[0]`.
- **Ein Index gleich der Länge.** Ein String aus 9 Zeichen hat die Indizes 0 bis 8. `code[9]` bricht mit
  `IndexError: string index out of range` ab, und `code[-10]` auch. Das ist ein
  Fehler vom Typ <DocLink doc="IndexError" />. Slices sind die Ausnahme: Sie schlagen nie fehl.
- **Ein Zeichen an Ort und Stelle ändern.** `code[0] = "X"` ist ein `TypeError` (<DocLink doc="TypeError" />).
  Baue einen neuen String, `"X" + code[1:]`, und weise ihn dem Namen zu.
- **Eine Zahl zu Text addieren.** `"item " + 5` bricht mit
  `TypeError: can only concatenate str (not "int") to str` ab. Mache die Zahl zuerst zu Text:
  `"item " + str(5)`.
- **Vergessen, dass ein Slice vor dem Endindex aufhört.** `code[3:7]` hat vier Zeichen, nicht fünf.

**Merke:** Ein String ist eine Folge von Zeichen: `len` zählt sie, `s[i]` wählt eines (ab 0, oder vom
Ende mit negativen Zahlen), `s[start:stop:step]` schneidet ein Stück (Ende ausgeschlossen), `in` findet einen
Teilstring, `+` und `*` bauen neue Strings, und `for ch in s` besucht jedes Zeichen. Ein String ist unveränderlich:
Du änderst ihn nie, du baust einen neuen und bindest den Namen neu.
