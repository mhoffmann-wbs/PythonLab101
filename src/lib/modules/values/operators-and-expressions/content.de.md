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

Python ist ein Taschenrechner, der sich Dinge merkt. Ein Stück Code, das sich zu einem Wert
ausrechnen lässt, etwa `7 * 6` oder `price + 1`, heißt **Ausdruck**. Die Zeichen, die Werte
verbinden, hier `*` und `+`, sind **Operatoren**, und die Werte, mit denen sie rechnen, ihre
**Operanden**. Python rechnet den Ausdruck aus, und das Ergebnis ist ein neuer Wert.

## Die Rechenoperatoren

| Operator | Bedeutung               | Beispiel | Ergebnis |
| -------- | ----------------------- | -------- | -------- |
| `+`      | addieren                | `7 + 2`  | `9`      |
| `-`      | subtrahieren            | `7 - 2`  | `5`      |
| `*`      | multiplizieren          | `7 * 2`  | `14`     |
| `/`      | dividieren              | `7 / 2`  | `3.5`    |
| `//`     | dividieren und abrunden | `7 // 2` | `3`      |
| `%`      | Rest der Division       | `7 % 2`  | `1`      |
| `**`     | Potenz                  | `7 ** 2` | `49`     |

Die Referenz beschreibt sie unter <DocLink doc="reference:arithmetic" />, die Zahlentypen
unter <DocLink doc="types:numeric" />. Zwei Einzelheiten solltest du kennen:

- `/` gibt **immer** einen `float`, auch wenn die Division aufgeht: `8 / 2` ist `4.0`.
- `//` und `%` gehören zusammen. `//` ist, wie oft eine Zahl ganz in eine andere passt, `%` ist, was
  übrig bleibt. Siebzehn Kekse auf fünf Personen: Jede bekommt `17 // 5`, also `3`, und `17 % 5`,
  also `2`, bleiben übrig. Probier es aus:

<PythonPanel code={examples.share} />

`3.4`, `3`, `2` und `289`. Mit `int`-Operanden geben `+`, `-`, `*`, `//` und `%` einen `int`, ebenso `**` mit einem Exponenten ab `0` (`2 ** -1` ist `0.5`).
Mit dem Rest prüfst du auch, ob eine Zahl gerade ist: `n % 2` ist bei geraden Zahlen `0`, bei
ungeraden `1`.

Bei negativen Zahlen rundet `//` **ab**, also zur kleineren Zahl hin, nicht zur Null: `-7 // 2` ist
`-4`, nicht `-3`. `%` zieht mit, sodass `-7 % 2` gleich `1` ist.

## Was zuerst drankommt

`2 + 3 * 4` ist `14`, nicht `20`: Wie in der Mathematik bindet `*` stärker als `+`. Diese Rangfolge
heißt **Vorrang** (Präzedenz). Vom stärksten zum schwächsten:

1. `**`
2. unäres `-` (das Minus vor einer einzelnen Zahl, wie in `-2`)
3. `*`, `/`, `//`, `%`
4. `+`, `-`

Operatoren desselben Rangs werden von links nach rechts gerechnet: `10 - 4 - 3` ist `3`.
**Klammern** gehen über alles: `(2 + 3) * 4` ist `20`. Setze sie immer, wenn die Reihenfolge nicht
auf einen Blick klar ist.

Zwei Dinge überraschen. `**` bindet stärker als das Minus davor, `-2 ** 2` heißt also `-(2 ** 2)`,
das ist `-4`; um minus zwei zu quadrieren, schreibst du `(-2) ** 2`, das ist `4`. Und `**` ist der
einzige Operator, der von rechts nach links rechnet: `2 ** 3 ** 2` ist `2 ** (3 ** 2)`, also `512`,
nicht `64`. Alle Ränge stehen unter <DocLink doc="reference:precedence" />.

<Predict code={examples.predict} output={'14\n20\n-4\n'}>

Die drei Zeilen nutzen die Regeln von oben. Was gibt jede aus?

</Predict>

## Eine Variable ändern: +=

Programme aktualisieren oft einen Wert: zu einer Summe addieren, einen mehr zählen.
`total = total + 5` macht das, und Python kennt eine kürzere Schreibweise, die **erweiterte
Zuweisung**: `total += 5`. Es gibt sie für jeden Rechenoperator: `-=`, `*=`, `/=`, `//=`, `%=`,
`**=`. Beschrieben sind sie unter <DocLink doc="reference:augmented-assignment" />.

`total += 5` ist keine neue Art von Änderung, sondern dasselbe Neubinden wie im Modul über Variablen.
Python rechnet `total + 5` aus, und der Name `total` wandert zum Ergebnis. Sieh es dir an:

<StepPlayer spec={specs.total} trace={traces.traces.total} />

Jede Zeile rechnet eine neue Zahl aus und setzt `total` darauf um: `0`, dann `5`, dann `8`, dann `16`.
Die alten Objekte werden nicht verändert; nichts zeigt mehr auf sie, darum verschwinden sie aus dem
Bild.

<TryThis>

- Ändere die Zahlen im Panel: Mit `people = 4` bekommt jeder `4` Kekse, und `1` bleibt übrig.
- Ergänze `print(8 / 2)`. Das Ergebnis ist `4.0`, nicht `4`.
- Ergänze `print(-7 // 2)` und `print(-7 % 2)`. Sie geben `-4` und `1` aus.
- Drück in der Schritt-Ansicht auf **Edit code**, ändere `total *= 2` zu `total **= 2` und geh es
  durch. Was ist `total` am Ende?

</TryThis>

## Fertige Helfer für Zahlen

Manche Rechnungen kommen so oft vor, dass Python eine **eingebaute Funktion** dafür hat: eine
Funktion, die von Anfang an da ist, wie `print`. Du rufst jede mit den Zahlen in Klammern auf, und
der Aufruf wird zu einem Wert ausgerechnet, genau wie ein Ausdruck.

| Aufruf              | Ergebnis | Was er tut                             |
| ------------------- | -------- | -------------------------------------- |
| `round(3.14159, 2)` | `3.14`   | rundet auf 2 Nachkommastellen          |
| `round(3.7)`        | `4`      | rundet auf die nächste ganze Zahl      |
| `abs(-7)`           | `7`      | gibt den Abstand zur Null (ohne Minus) |
| `min(4, 9, 2)`      | `2`      | wählt die kleinste von mehreren Zahlen |
| `max(4, 9, 2)`      | `9`      | wählt die größte von mehreren Zahlen   |
| `divmod(17, 5)`     | `(3, 2)` | gibt `17 // 5` und `17 % 5` auf einmal |

Die Doku beschreibt sie unter <DocLink doc="round" />, <DocLink doc="abs" />, <DocLink doc="min" />, <DocLink doc="max" />
und <DocLink doc="divmod" />. Probier sie aus:

<PythonPanel code={examples.helpers} />

`round(price, 2)` gibt `23.46`, einen `float`; ohne die zweite Zahl gibt `round(price)` die ganze
Zahl `23`, einen `int`. `abs(3 - 10)` ist `7`: wie weit zwei Zahlen auseinanderliegen, egal welche
größer ist. `divmod(17, 5)` liefert beide Ergebnisse der Keks-Division als Paar, `(3, 2)`; das
Kapitel über Sammlungen nennt so ein Paar Tupel.

Eine Regel von `round` überrascht: Eine Zahl genau in der Mitte zwischen zwei ganzen Zahlen geht
zur **geraden**. `round(2.5)` ist `2`, `round(3.5)` ist `4`. So gleichen sich Auf- und Abrunden über
viele Zahlen aus.

<Predict code={examples.predictRound} output={'8 8\n2.5 -3\n'}>

Zwei Zeilen, vier Ergebnisse. Was geben sie aus?

</Predict>

## Auch Text kann rechnen

`+` und `*` funktionieren auch mit Strings. `+` hängt zwei Strings aneinander, `*` mit einer ganzen
Zahl wiederholt einen: `"ab" + "cd"` ist `"abcd"` und `"ab" * 3` ist `"ababab"`. Andere Operatoren
ergeben für Text keinen Sinn: `"ab" - "a"` ist ein Fehler.

## Typische Fehler

- **`0.1 + 0.2` gleich `0.3` erwarten.** Es gibt `0.30000000000000004` aus. Ein Computer speichert
  Floats binär, und `0.1` hat keine exakte Binärdarstellung, so wie ein Drittel keine exakte
  Dezimaldarstellung hat. Der winzige Fehler ist in jeder Programmiersprache normal. Rechne nicht
  damit, dass eine Rechnung mit Floats eine Dezimalzahl genau trifft. Um so ein Ergebnis zu zeigen,
  runde es: `round(0.1 + 0.2, 2)` ist `0.3`.
- **Von `/` eine ganze Zahl erwarten.** `10 / 5` ist `2.0`. Nimm `//`, wenn du ganze Male willst.
- **Durch null teilen.** `1 / 0` bricht mit `ZeroDivisionError: division by zero` ab; `//` und `%`
  ebenso.
- **Von `round` Nullen am Ende erwarten.** `round(5.0, 2)` ist `5.0`, nicht `5.00`: Eine Zahl
  behält keine Nullen am Ende. Um einen Preis mit zwei Stellen auszugeben, formatierst du ihn als
  Text, wie das Kapitel über Text zeigt.
- **Text und Zahlen mischen.** `"ab" * 3` wiederholt, aber `"3" + 4` bricht mit
  `TypeError: can only concatenate str (not "int") to str` ab. Wandle den Text zuerst um:
  `int("3") + 4`.

**Merke:** Ein Ausdruck wird zu einem Wert ausgerechnet. `/` gibt immer einen Float; `//` und `%`
geben den ganzen Teil und den Rest. Zuerst kommt `**`, dann `*`, `/`, `//`, `%`, dann `+`, `-`;
Klammern gehen vor. `x += 1` ist `x = x + 1`: Der Name wandert zu einem neuen Wert. `round`, `abs`,
`min`, `max` und `divmod` sind eingebaute Funktionen für alltägliche Rechnungen.
