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

Ein Programm muss sich Dinge merken: einen Preis, eine Stadt, die Temperatur von heute. Python hält
jedes davon als **Wert** im Speicher des Computers, etwa die Zahl `3` oder den Text `"Lisbon"`. Um
einen Wert später wieder zu benutzen, gibst du ihm einen **Namen**.

`price = 3` ist eine **Zuweisung**. Lies sie von rechts nach links: Python erzeugt zuerst den Wert
rechts, `3`, und lässt dann den Namen `price` auf ihn zeigen. Ab da steht `price` in deinem Code für
den Wert, auf den der Name zeigt. Einen Namen, der auf einen Wert zeigt, nennt man **Variable**.

Das `=` ist nicht das „gleich“ aus der Mathematik. Es behauptet nicht, dass beide Seiten gleich sind;
es ist eine Anweisung: Lass diesen Namen auf jenen Wert zeigen. Die Python-Referenz beschreibt es
unter Zuweisungen: <DocLink doc="reference:assignment" />.

## Schritt für Schritt durch den Speicher

Die Schritt-Ansicht unten zeigt, was im Speicher passiert, Zeile für Zeile. Links stehen die Namen:
Python bewahrt die Namen deines Programms in einem Kasten namens **Global** auf (weitere solche
Kästen lernst du bei Funktionen kennen). Rechts stehen die **Objekte**: Jeder Wert liegt als Objekt
im Speicher, und ein Pfeil zeigt, auf welches Objekt ein Name zeigt. Drück → oder **Abspielen**.

<StepPlayer spec={specs.total} trace={traces.traces.total} />

Achte auf die letzten Schritte:

- `total = price * count` rechnet `3 * 2` einmal aus, und `total` zeigt auf das Ergebnis, ein neues
  Objekt `6`.
- `price = 4` verändert das Objekt `3` nicht. Python erzeugt ein neues Objekt `4` und setzt den
  Namen `price` darauf um. Einem Namen so einen neuen Wert zu geben, heißt, ihn **neu zu binden**.
  Auf `3` zeigt nichts mehr, darum zeigt die Schritt-Ansicht es nicht mehr an.
- `total` zeigt weiter auf `6`. Eine Variable behält den Wert, den sie bekommen hat, nicht die
  Rechnung, aus der er stammt. Darum gibt `print(total)` `6` aus.

Spätere Schritt-Ansichten zeichnen kleine Werte wie Zahlen und kurze Texte direkt neben ihren Namen,
um Platz zu sparen. Die Idee bleibt dieselbe: Ein Name zeigt auf einen Wert.

<Predict code={examples.predict} output={'15 10\n'}>

`b = a` lässt `b` auf dasselbe Objekt zeigen wie `a`. Dann wird `a` neu gebunden. Was gibt die
letzte Zeile aus?

</Predict>

## Namen in einem Programm

Hier beschreiben zwei Variablen das Wetter in einer Stadt. Das Programm gibt einen Satz aus, erhöht
die Temperatur und gibt noch einmal aus.

<PythonPanel code={examples.weather} />

Die Ausgabe ist `Lisbon is 21 degrees`, dann `Lisbon is now 24 degrees`. Als Mathematik wäre
`temperature = temperature + 3` Unsinn; als Anweisung ist es klar: Nimm den Wert, auf den
`temperature` gerade zeigt (`21`), zähl `3` dazu und lass `temperature` auf das Ergebnis zeigen
(`24`).

<TryThis>

- Setz deine eigene Stadt ein und führe das Programm erneut aus.
- Schreib `temperature = 30` in eine neue Zeile vor dem letzten `print`. Welche Temperatur gibt die
  letzte Zeile jetzt aus?
- Drück in der Schritt-Ansicht oben auf **Code bearbeiten**, ändere `price = 4` in `count = 5` und
  drück **Schritt für Schritt**. Ändert sich `total`?

</TryThis>

## Mehrere Namen in einer Zeile

Eine Zuweisung kann mehreren Namen auf einmal einen Wert geben. Schreib die Namen links und die Werte
rechts hin, jeweils durch Kommas getrennt: `width, height = 4, 3` lässt `width` auf `4` und `height`
auf `3` zeigen. Das ist eine **Mehrfachzuweisung** (multiple assignment). Es muss so viele Werte wie
Namen geben.

<PythonPanel code={examples.pair} />

Es gibt `12` aus. Python berechnet zuerst **alle** Werte rechts und lässt erst dann die Namen links
auf sie zeigen. Das ermöglicht einen hübschen Trick: zwei Namen vertauschen. Drück → oder **Play**.

<StepPlayer spec={specs.swap} trace={traces.traces.swap} />

In Zeile 3 wird zuerst die rechte Seite `right, left` berechnet: die Objekte `'coffee'` und `'tea'`.
Dann zeigt `left` auf `'coffee'` und `right` auf `'tea'`. Python erzeugt keine neuen Objekte; die
beiden Pfeile tauschen nur die Plätze. Kapitel 6 zeigt, was dahinter passiert (ein Tupel).

Der naheliegende Weg in zwei Zeilen funktioniert nicht:

<PythonPanel code={examples.swapWrong} />

Er gibt `coffee coffee` aus. Nach `left = right` zeigen beide Namen auf `'coffee'`, und auf `'tea'`
zeigt nichts mehr, also hat `right = left` nichts mehr zum Zurücktauschen.

## Gute Namen

Ein Name darf Buchstaben, Ziffern und den Unterstrich `_` enthalten. Er darf nicht mit einer Ziffer
beginnen und kein Leerzeichen enthalten. Groß- und Kleinschreibung zählen: `price` und `Price` sind
zwei verschiedene Namen. Wörter, die Python selbst benutzt, etwa `class`, `for` oder `if`, sind
**Schlüsselwörter** und können keine Namen sein. Du findest sie alle
unter <DocLink doc="reference:identifiers" />.

Üblich ist es, Python-Namen kleinzuschreiben, mit einem Unterstrich zwischen den Wörtern:
`unit_price`, `first_name`. Wähle Namen, die sagen, was der Wert bedeutet: `temperature` sagt mehr
als `t`. Namen im Code sind meist englisch, wie die Wörter von Python selbst.

<TryThis>

- Schreib `2nd_price = 5` in das Feld oben und führe es aus. Python bricht mit
  `SyntaxError: invalid decimal literal` ab: Ein Name darf nicht mit einer Ziffer beginnen.
  `price_2` geht.
- `my price = 3` bricht mit `SyntaxError: invalid syntax` ab, `class = 3` ebenso.

</TryThis>

## Typische Fehler

- **Einen Namen benutzen, bevor er einen Wert hat.** Python läuft von oben nach unten, und ein Name
  existiert erst, wenn seine Zuweisung gelaufen ist. `print(count)` über `count = 1` bricht mit
  `NameError: name 'count' is not defined` ab.
- **Ein Tippfehler im Namen.** Python kann nicht wissen, was du gemeint hast, macht aber einen
  Vorschlag. Führ das Feld unten aus: Der Fehler endet mit
  `NameError: name 'prise' is not defined. Did you mean: 'price'?`. Ein falscher Großbuchstabe
  bekommt dieselbe Hilfe: `print(Price)` schlägt `price` vor.
- **Unterschiedlich viele Namen und Werte.** `width, height = 4, 3, 2` bricht mit
  `ValueError: too many values to unpack (expected 2, got 3)` ab.
- **Erwarten, dass sich eine Variable selbst aktualisiert.** Wie bei `total` oben: Eine Variable
  behält den Wert, den sie bekommen hat. Ändert sich `price` später, rechne `total` neu aus.

<PythonPanel code={examples.typo} />

**Merke:** `name = value` lässt einen Namen auf einen Wert zeigen, ein Objekt im Speicher. Eine neue
Zuweisung an den Namen setzt ihn auf einen neuen Wert um; andere Namen behalten ihren. Namen
bestehen aus Buchstaben, Ziffern und `_`, beginnen nicht mit einer Ziffer, und Groß- und
Kleinschreibung zählen. `a, b = b, a` vertauscht zwei Namen, weil die rechte Seite zuerst berechnet
wird.
