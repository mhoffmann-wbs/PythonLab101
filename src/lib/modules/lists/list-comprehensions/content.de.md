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

Eine sehr häufige Aufgabe: Du nimmst eine Liste und machst eine neue daraus, in der jedes Element
verändert ist oder nur einige Elemente behalten werden. Das geht mit einer Schleife und `append`.
Python kennt eine kürzere Schreibweise für dasselbe, die **List Comprehension**. Sie steht
unter <DocLink doc="tutorial:list-comprehensions" />.

## Die Schleife, die du schon kennst

Du hast vier Preise und willst jeden mit 50 % Steuer (ein ausgedachter Satz, damit die Zahlen einfach
bleiben). Die Schleife beginnt mit einer leeren Liste, geht die Preise durch und hängt pro Runde einen
neuen Wert an:

<PythonPanel code={examples.loop} />

Das gibt `[30.0, 7.5, 18.0, 12.0]` aus. Dieselbe Liste als Comprehension:

<PythonPanel code={examples.comprehension} />

Die Ausgabe ist dieselbe, und `prices` selbst ändert sich nicht. Lies die Zeile von links nach rechts
wie einen Satz: `price * 1.5` **for** `price` **in** `prices`, also "`price * 1.5` für jedes `price` in
`prices`". Die eckigen Klammern `[ ]` sagen, dass die Ergebnisse in einer neuen Liste gesammelt werden.
Die drei Teile sind dieselben wie in der Schleife: Der `for`-Teil ist die Schleifenzeile, und was davor
steht, ist das, was die Schleife anhängt.

## Nur einige Elemente behalten

Eine Comprehension kann mit `if` und einer Bedingung enden. Ein Element, das die Bedingung nicht
erfüllt, fällt weg. Hier dieselbe Aufgabe zweimal, einmal als Schleife und einmal als Comprehension:
Behalte die Preise unter 10.

<PythonPanel code={examples.loopFiltered} />

<PythonPanel code={examples.filtered} />

Beide geben `[5, 8]` aus. In der Schleife steht `append` im `if`; in der Comprehension ist das `if`
der letzte Teil. Hier die Schleifenversion im Speicher. Drücke → oder **Abspielen**.

<StepPlayer spec={specs.loop} trace={traces.traces.loop} />

Achte auf diese Schritte:

- `cheap = []` legt eine neue, leere Liste an. Sie wächst nur in der `append`-Zeile, und nur in Runden,
  in denen das `if` wahr ist: nach `5` und nach `8`.
- `price` nimmt in jeder Runde das nächste Element an. Nach der Schleife ist es noch `8`, denn eine
  Schleife lässt ihre Variable zurück.
- Die Runden mit `20` und `12` überspringen das `append`: Der Schritt geht vom `if` direkt zurück zum
  `for`.

Jetzt die Comprehension, Schritt für Schritt:

<StepPlayer spec={specs.comprehension} trace={traces.traces.comprehension} />

Hier bleibt der Schritt fünfmal in Zeile 2, und `cheap` gibt es noch nicht. Dann zeigt es in einem
Schritt auf die fertige Liste `[5, 8]`. Die Schritt-Ansicht zeigt gar kein `price`, und die Liste ist beim Bauen
nicht zu sehen; die Comprehension erledigt die Schleife innerhalb dieser einen Zeile. Das Ergebnis im
Speicher ist dasselbe.

<Predict code={examples.predict} output={"[40, 24]\n"}>

Diese Comprehension hat beide Teile: einen Ausdruck, der jedes Element ändert, und einen Filter.
Welche Preise kommen durch den Filter, und was gibt das Programm aus?

</Predict>

<TryThis>

- Ändere in der gefilterten Comprehension `price < 10` zu `price >= 10`. Die Ausgabe ist `[20, 12]`.
- Ändere in der ersten Comprehension `price * 1.5` zu `price * 2`. Welche Liste erwartest du?
- Schreibe die Schleifenversion deiner geänderten Comprehension und vergleiche die beiden Ausgaben.

</TryThis>

## Wann die Schleife besser ist

Eine Comprehension dient dazu, **eine Liste zu bauen**: ein Ausdruck pro Element, vielleicht ein
Filter. Eine Schleife ist besser, wenn der Rumpf etwas anderes tut:

<PythonPanel code={examples.printing} />

Das gibt `Price: 20`, `Price: 5`, `Price: 12` und `Price: 8` aus. Es gibt nichts zu sammeln, also
braucht es keine Liste. Behalte die Schleife auch, wenn der Rumpf mehrere Anweisungen hat oder mehr als
eine Bedingung und etwas Überlegung braucht: Eine lange Comprehension ist schwerer zu lesen als die
Schleife, die sie ersetzt.

## Häufige Fehler

- **Eine Comprehension nur wegen der Nebenwirkung.** `result = [print(p) for p in prices]` gibt zwar
  jeden Preis aus, baut aber auch die Liste `[None, None, None, None]`, weil `print` `None`
  zurückgibt. Brauchst du die Liste nicht, nimm eine Schleife.
- **Die Schleifenvariable danach erwarten.** Nach einer Comprehension gibt es die Variable `price` nicht:
  Wer sie benutzt, bekommt `NameError: name 'price' is not defined. Did you mean: 'prices'?`. Nach einer Schleife gibt es sie, wie die
  Schritt-Ansicht zeigte.
- **Zu viel hineinpacken.** Wenn du eine Comprehension dreimal lesen musst, schreibe die Schleife. Die
  Schleife ist nicht schlechter, nur länger.
- **Die Klammern vergessen.** Die `[ ]` machen das Ergebnis zu einer Liste.

**Merke:** `[expr for x in items]` ist die Kurzform von "mit einer leeren Liste beginnen, durchlaufen
und `expr` anhängen". Mit `if bedingung` am Ende behältst du nur einige Elemente. Lies sie von links
nach rechts, und nimm eine Schleife, wenn der Rumpf etwas anderes tut, als eine Liste zu bauen.
