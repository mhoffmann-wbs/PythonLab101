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

Eine Liste kann beliebige Werte enthalten, und eine Liste ist selbst ein Wert. Also kann eine Liste
andere Listen enthalten. So speicherst du ein **Raster**: Sitzreihen in einem Kino, ein
Tic-Tac-Toe-Brett, einen Wochenstundenplan. Die äußere Liste ist das ganze Raster, jedes ihrer
Elemente ist eine Zeile, und jede Zeile ist eine Liste von Zellen.

## Ein Raster und seine Zellen

<PythonPanel code={examples.seats} />

`seats` hat zwei Zeilen mit je drei Sitzen. Eine Zelle erreichst du mit zwei Indizes, wie in <DocLink doc="reference:subscriptions" />: `seats[1]` ist die zweite Zeile (die Zählung beginnt bei
0), und `seats[1][0]` ist das erste Element dieser Zeile. Das erste `print` zeigt `taken`. Die
Zuweisung `seats[0][2] = "taken"` ändert eine Zelle, also zeigt `print(seats[0])`
`['free', 'taken', 'taken']`.

Um jede Zelle zu besuchen, setzt du eine Schleife in eine Schleife. Das äußere `for` nimmt jeweils
eine Zeile, das innere `for` nimmt die Sitze dieser Zeile nacheinander, und der Zähler steigt für
jedes `"taken"`. Die letzte Zeile gibt `4 of 6 seats taken` aus. Die Listen selbst beschreiben <DocLink doc="types:list" /> und <DocLink doc="tutorial:more-on-lists" />.

## Die Falle: drei Plätze, eine Zeile

<Predict code={examples.predict} output={"[[1, 0, 0], [1, 0, 0], [1, 0, 0]]\n"}>

`[0] * 3` erzeugt die Liste `[0, 0, 0]`, und `* 3` wiederholt eine Liste dreimal. Das baut also ein
Brett aus drei Zeilen mit je drei Nullen. Dann wird eine Zelle, die erste der ersten Zeile, auf `1`
gesetzt. Was zeigt `print(board)`?

</Predict>

Alle drei Zeilen haben sich geändert. `[0] * 3` wird nur einmal gebaut, und das äußere `* 3`
kopiert diese Zeile nicht: Es legt **dieselbe Zeile** in drei Plätze. Die Schritt-Ansicht zeigt
es. Drücke → oder **Abspielen**.

<StepPlayer spec={specs.trap} trace={traces.traces.trap} />

Achte auf diese Schritte:

- Nach der ersten Zeile zeigt `board` auf eine Liste mit drei Plätzen. Alle drei Pfeile gehen zur
  **selben** Zeile, die `0, 0, 0` enthält. Im Speicher gibt es nur zwei Listen, nicht vier.
- `board[0][0] = 1` sucht zuerst `board[0]`, das ist diese Zeile, und ändert dann ihr erstes
  Element. Es ist egal, über welchen Platz du gekommen bist: Jeder führt zur selben Zeile, also
  sieht man die Änderung in allen dreien.

Die Zahlen sind unschuldig, denn eine Zahl lässt sich nicht an Ort und Stelle ändern. Das Problem
ist eine veränderbare (**mutable**) Liste, die `*` wiederholt: Du bekommst mehrere Verweise auf ein
Objekt, derselbe Effekt wie bei zwei Namen für eine Liste.

## Die Lösung: jede Zeile einzeln bauen

Baue die Zeilen nacheinander, sodass jede Runde der Schleife eine neue Liste erzeugt. Die
Schleifenvariable heißt `_`, ein üblicher Name für einen Wert, den der Schleifenrumpf nicht braucht:
hier zählen nur die drei Runden.

<StepPlayer spec={specs.fixed} trace={traces.traces.fixed} />

Achte auf diese Schritte:

- `row = [0] * 3` läuft in jeder Runde und erzeugt eine **neue** Liste. Der Name `row` wechselt
  dorthin, und `board.append(row)` fügt einen Platz hinzu, der auf sie zeigt.
- Nach der Schleife hat `board` drei Plätze mit drei verschiedenen Pfeilen. Der Name `row` zeigt
  noch auf die letzte Zeile, ist aber nur ein weiterer Name für sie.
- `board[0][0] = 1` ändert nur die erste Zeile.

<PythonPanel code={examples.fixed} />

Die Ausgabe ist `[[1, 0, 0], [0, 0, 0], [0, 0, 0]]`. Einen kürzeren Weg, die Zeilen zu bauen, die
Listen-Abstraktion (list comprehension), gibt es in einem späteren Modul.

<TryThis>

- Drücke in der ersten Schritt-Ansicht **Code bearbeiten** und schreibe stattdessen `board[2][1] = 5`. In
  welchen Zeilen steht die 5?
- Ändere die erste Zeile in `board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]` und gehe noch einmal
  durch. Jetzt ist jede Zeile eine eigene Liste.

</TryThis>

## Ein Raster kopieren

`grid.copy()` macht eine neue **äußere** Liste, aber ihre Plätze zeigen auf dieselben Zeilen. Das
ist eine **flache Kopie** (shallow copy):

<PythonPanel code={examples.copied} />

Das erste `print` zeigt `[[99, 2], [3, 4]]`: Die Änderung an `copied[0][0]` ging über die geteilte
erste Zeile und hat auch `grid` geändert. Das zweite zeigt `[[99, 2], [3, 4], [5, 6]]`: Das
`append` hat nur die äußere Liste der Kopie geändert, also gibt es die neue Zeile `[5, 6]` nur dort.

Um auch die Zeilen zu kopieren, nimm `copy.deepcopy` aus dem Modul <DocLink doc="lib:copy" />, das
Listen in Listen bis ganz nach unten kopiert:

<PythonPanel code={examples.deep} />

Die Ausgabe ist `[[1, 2], [3, 4]]` und `[[99, 2], [3, 4]]`: Jetzt behält `grid` seine Werte.

## Häufige Fehler

- **`[[0] * 3] * 3`.** Alle Zeilen sind eine Liste, wie oben. Baue jede Zeile in einer Schleife.
- **Ein zu großer Index.** Bei zwei Zeilen bricht `seats[2][0]` mit
  `IndexError: list index out of range` ab, ebenso `seats[0][3]`, denn eine Zeile hat nur drei
  Sitze. Der letzte gültige Index ist um eins kleiner als die Länge.
- **Ein Klammerpaar für beide Indizes.** `grid[row][col]` nimmt zuerst die Zeile, dann die Spalte,
  jede in eigenen Klammern. `seats[0, 1]` geht
  nicht und bricht mit `TypeError: list indices must be integers or slices, not tuple` ab;
  schreibe `seats[0][1]`.

**Merke:** Eine Liste von Listen ist ein Raster: `grid[row][col]` erreicht eine Zelle, und eine
Schleife in einer Schleife besucht alle Zellen. `[row] * 3` wiederholt einen Verweis, nicht die
Zeile, also baue jede Zeile einzeln. Eine flache Kopie wie `grid.copy()` teilt die Zeilen;
`copy.deepcopy` kopiert sie mit.
