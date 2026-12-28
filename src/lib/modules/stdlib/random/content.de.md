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

Eine Verlosung braucht einen Gewinner, den niemand vorhersagen kann, und ein Brettspiel braucht
Würfel. Python bringt beides im Modul **random** mit, das zur Standardbibliothek gehört (siehe <DocLink doc="lib:index" />). Wie jedes Modul muss es zuerst importiert werden: `import random`.
Danach schreibst du jedes Werkzeug als `random.name(...)`. Das Modul ist in <DocLink doc="lib:random" /> beschrieben.

## Die fünf Alltagswerkzeuge

- `random.random()` liefert eine Dezimalzahl von `0.0` bis ausschließlich `1.0`.
- `random.randint(a, b)` liefert eine ganze Zahl von `a` bis `b`, und **beide Enden gehören dazu**:
  `random.randint(1, 6)` kann eine `1` und kann eine `6` liefern, wie ein Würfel. Siehe <DocLink doc="random.randint" />.
- `random.choice(items)` wählt ein Element aus einer Liste (oder einer anderen Sequenz). Siehe <DocLink doc="random.choice" />.
- `random.sample(items, k)` wählt `k` verschiedene Elemente: nichts wird doppelt gezogen, und die
  Liste selbst bleibt unverändert.
- `random.shuffle(items)` bringt eine Liste in eine neue zufällige Reihenfolge, und zwar **an Ort
  und Stelle**: Sie verändert die Liste, die du übergibst, und gibt `None` zurück.

## Zufällig, aber wiederholbar

Die Zahlen sind nicht wirklich zufällig. Python berechnet sie mit einer Formel, die bei einer Zahl
namens **Seed** (Startwert) beginnt, und die Ergebnisse sehen nur zufällig aus: Sie sind
**pseudozufällig**. Ohne Anweisung wählt Python bei jedem Start einen anderen Seed (ein Programm,
das nur würfelt, würfelt also jedes Mal anders). Mit `random.seed(7)` wählst du den Seed selbst,
siehe <DocLink doc="random.seed" />, und ab dann ist die Folge der Zahlen immer dieselbe.

<PythonPanel code={examples.basics} />

Nach `random.seed(7)` zeigen die drei Würfel `3 2 4`, dann kommt `random.random()` mit
`0.6509344730398537`, danach wählt `choice` `Ana` und `sample` liefert `['Ana', 'Ben']`. Führst du
es noch einmal aus, erhältst du genau dieselben Zeilen. Ein anderer Seed ergibt eine andere Folge.

Wozu ist das gut? Beim Testen eines Programms willst du wissen, was die richtige Ausgabe ist. Mit
Seed würfelt ein Programm in jedem Lauf dieselben Würfe, du kannst die Ausgabe mit deiner
Erwartung vergleichen, und ein gefundener Fehler tritt so lange wieder auf, bis du ihn behoben hast.
Entfernst du die Seed-Zeile, wenn das Programm fertig ist, ist es wieder unvorhersehbar. Der Seed
startet die Folge neu:

<PythonPanel code={examples.repeat} />

Beide Zeilen geben `3 2 4` aus, weil das zweite `random.seed(7)` dieselbe Folge wieder von vorn
beginnt.

## Eine Liste an Ort und Stelle mischen

Eine Verlosung: vier Namen gehen hinein, ein Gewinner kommt heraus. Die Schritt-Ansicht setzt den
Seed, mischt die Liste und zieht dann. Drücke → oder **Abspielen**.

<StepPlayer spec={specs.raffle} trace={traces.traces.raffle} />

Achte auf diese Schritte:

- `import random` legt das Modul `random` in den Speicher, als Objekt, das du über den Namen
  `random` erreichst.
- `queue = names` gibt der einen Liste einen zweiten Namen, wie du es von Listen kennst.
- `random.shuffle(names)` baut keine neue Liste. Es ordnet **dieselbe** Liste neu: `names` und
  `queue` zeigen weiter auf sie, und beide zeigen jetzt `['Dev', 'Ben', 'Ana', 'Cleo']`.
- `result` ist `None`, weil `shuffle` nichts zurückgibt, und `print(result)` schreibt `None`. Die
  Arbeit wurde an der Liste erledigt, nicht als Wert zurückgegeben.
- `random.choice(queue)` wählt einen Namen aus der gemischten Liste: `Dev`. Da der Seed feststeht,
  ist die Wahl in jedem Lauf dieselbe.

<Predict code={examples.predict} output={"True\n6 6\n"}>

Welche Zahlen herauskommen, kannst du nicht wissen, beide Zeilen aber trotzdem vorhersagen. Die
erste vergleicht zwei Zahlen, die jeweils direkt nach demselben Seed gezogen werden. Die zweite
zieht mit `sample` sechs Lottozahlen von `1` bis `49` (`range(1, 50)` steht für diese Zahlen) und
gibt aus, wie viele es sind und wie viele verschiedene (`set` entfernt Wiederholungen). Was geben
die beiden Zeilen aus?

</Predict>

<TryThis>

- Klicke in der Schritt-Ansicht auf **Code bearbeiten**, ändere `random.seed(7)` in `random.seed(8)`
  und gehe noch einmal durch. Die gemischte Liste ist jetzt `['Ana', 'Cleo', 'Dev', 'Ben']`, und
  der Gewinner ist `Cleo`.
- Füge `print(random.sample(names, 5))` als letzte Zeile an. Es gibt nur vier Namen, also bricht
  der Lauf ab mit `ValueError: Sample larger than population or is negative`.

</TryThis>

## Häufige Fehler

- **Das Ergebnis von `shuffle` zuweisen.** `names = random.shuffle(names)` mischt die Liste und
  ersetzt dann den Namen `names` durch `None`, die Liste ist verloren. Rufe `random.shuffle(names)`
  in einer eigenen Zeile auf und arbeite mit `names` weiter. Dasselbe gilt für Listenmethoden,
  die eine Liste an Ort und Stelle verändern, etwa `sort()`.
- **Erwarten, dass `randint` vor `b` aufhört.** Anders als `range` schließt `random.randint(1, 6)`
  die `6` ein. Und die erste Zahl darf nicht größer sein als die zweite: `random.randint(5, 1)`
  bricht ab mit `ValueError: empty range in randint(5, 1)`.
- **Aus nichts wählen.** `random.choice([])` bricht ab mit
  `IndexError: Cannot choose from an empty sequence`, einem <DocLink doc="IndexError" />, weil es
  nichts zu wählen gibt. Das passiert, wenn eine Liste vor der Wahl leer geworden ist.
- **Mehr ziehen, als da ist.** `random.sample(names, 5)` aus vier Namen bricht mit einem <DocLink doc="ValueError" /> ab, wie die Aufgabe oben zeigt.
- **`random` für Geheimnisse verwenden.** Seine Zahlen lassen sich aus dem Seed nachbilden, sie sind
  also für Passwörter oder Sicherheits-Tokens nicht sicher. Dafür hat Python das Modul `secrets`.

**Merke:** `import random`, dann `randint(a, b)` (beide Enden eingeschlossen), `random()`,
`choice`, `sample` (ohne Wiederholung) und `shuffle` (an Ort und Stelle, gibt `None` zurück). Die
Zahlen sind pseudozufällig, und `random.seed(n)` macht die Folge in jedem Lauf gleich, so lässt sich
ein Programm mit Zufall testen.
