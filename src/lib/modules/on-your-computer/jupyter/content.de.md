<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Bisher hast du ein ganzes Programm von oben nach unten laufen lassen. Wenn du Daten untersuchst oder eine Idee
ausprobierst, willst du oft etwas anderes: ein paar Zeilen ausführen, das Ergebnis ansehen, etwas ändern und
noch einmal laufen lassen. Das kennst du vom Python-Prompt, der <DocLink doc="glossary:repl" /> aus der
interaktiven Anleitung. Ein **Notebook** ist diese Idee als Dokument, das du speichern kannst.

## Was ein Notebook ist

Ein Notebook ist eine Datei mit der Endung `.ipynb`, aufgebaut aus **Zellen**. Eine Zelle ist entweder
**Code** oder **Text** (Notizen, Überschriften, Erklärungen). Du führst eine Code-Zelle aus, und das Ergebnis
erscheint direkt darunter. Code, Ergebnisse und deine Kommentare bleiben in einer Datei zusammen, du kannst sie
jemandem schicken, und er sieht, was du getan hast. Auch Diagramme aus matplotlib erscheinen unter der Zelle.

Das gängigste Programm für Notebooks ist **JupyterLab**, es läuft in deinem Webbrowser. Sein älteres Geschwister
heißt Jupyter Notebook, und auch VS Code öffnet `.ipynb`-Dateien, mit denselben Zellen. Installiere JupyterLab
mit pip in einem Terminal und starte es:

```bash
python -m pip install jupyterlab
jupyter lab
```

Der zweite Befehl startet einen kleinen Server auf deinem Computer und öffnet eine Seite im Browser. Sie zeigt
deine Ordner, und ein Klick auf **New, Notebook** gibt dir ein leeres Notebook. Die aktuelle Zelle führst du mit
Umschalt und Eingabe aus.

## Der Kernel und der letzte Ausdruck

Hinter dem Notebook läuft ein einziges Python, der **Kernel**. Er startet, wenn du das Notebook öffnest, und
hält jede Variable, die du anlegst, im Speicher, bis du ihn beendest oder neu startest. Jede Code-Zelle wird an
dieses eine Python geschickt.

Eine Zelle kann außerdem etwas, was ein Skript nicht kann: Ist ihre **letzte Zeile ein Ausdruck**, zeigt das
Notebook seinen Wert unter der Zelle, ohne `print`. Das ist dasselbe, wie einen Ausdruck am Python-Prompt zu
tippen. Die Panels unten verhalten sich wie drei Zellen eines Notebooks, weil sie denselben Namen teilen. Führe
sie von oben nach unten aus:

<PythonPanel code={examples.cell1} scope="notebook" />

<PythonPanel code={examples.cell2} scope="notebook" />

<PythonPanel code={examples.cell3} scope="notebook" />

Die erste Zelle legt die Liste an und zeigt nichts, denn sie endet mit einer Zuweisung. Die zweite hängt eine
Zahl an und endet mit `len(scores)`, also zeigt sie `4`. Die dritte zeigt `16`, die Summe von `3`, `1`, `2` und
`10`. Das `scores` aus der ersten Zelle ist in der zweiten und dritten noch da: **Zellen teilen ihre
Variablen**.

## Die Falle: die Reihenfolge, in der du ausführst

Der Kernel liest das Notebook nicht von oben nach unten. Er tut, was du ihm sagst, **in der Reihenfolge, in der
du die Zellen ausführst**. Führe die zweite Zelle noch einmal aus. Sie zeigt `5`, denn die Liste enthält schon
eine `10` und bekommt eine weitere. Die Zelle hat sich nicht geändert, aber der Speicher dahinter. Führst du die
dritte Zelle erneut aus, zeigt sie `26`.

<Predict code={examples.predict} output={'5\n'}>

Zelle eins, dann Zelle zwei zweimal, als ein Programm geschrieben: Was gibt die letzte Zeile aus?

</Predict>

Dieselbe Falle in anderen Formen:

- **Eine Zelle, zweimal ausgeführt,** hängt die Zahl zweimal an, wie oben. In einem Skript läuft jede Zeile
  genau einmal.
- **Eine übersprungene Zelle.** Führst du in einem frischen Notebook zuerst die dritte Zelle aus, bricht sie mit
  `NameError: name 'scores' is not defined` ab, denn die erste Zelle ist nie gelaufen.
- **Eine Zelle, die später geändert wurde.** Was unter einer Zelle steht, kann von einer älteren Version des
  Codes oder einem älteren Stand der Variablen stammen. Notebooks warnen dich nicht.

Der Ausweg ist der Menüpunkt **Restart Kernel and Run All Cells**. Er wirft den ganzen Speicher weg und führt
jede Zelle einmal von oben nach unten aus. Mach das, bevor du ein Notebook weitergibst: Läuft es dann noch,
kann es jeder ausführen.

<TryThis>

- Führe die drei Panels der Reihe nach aus, dann das zweite noch einmal. Es zeigt `5`. Führe das dritte aus und
  sieh `26`.
- Führe das erste Panel noch einmal aus und danach das zweite. Die Liste ist neu, und das zweite zeigt wieder
  `4`.
- Lade die Seite neu und führe nur das dritte Panel aus. Der Lauf bricht mit dem `NameError` von oben ab: Der
  Kernel dieser Seite hat leer angefangen.

</TryThis>

## Häufige Fehler

- **Der Reihenfolge auf dem Bildschirm trauen.** Ein Notebook sieht aus wie ein Skript, ist aber keines. Wirken
  Ergebnisse seltsam, starte den Kernel neu und führe alle Zellen aus.
- **Ein Paket aus einer Zelle installieren.** Nimm lieber das Terminal: dort `python -m pip install`. Dann landet
  das Paket in demselben Python, das das Notebook nutzt, wenn du `jupyter lab` aus diesem Python gestartet hast,
  siehe die nächste Seite über virtuelle Umgebungen.
- **Den Browser-Tab schließen und denken, das Notebook sei weg.** Der Kernel läuft weiter in dem Terminal, in dem
  du `jupyter lab` gestartet hast. Beende ihn dort mit Strg und C.
- **Das Speichern vergessen.** Die `.ipynb`-Datei enthält deine Zellen und ihre Ergebnisse, speichere sie wie
  jedes Dokument.

Für die nächsten Schritte in der Python-Welt lies <DocLink doc="tutorial:whatnow" />.

**Merke:** Ein Notebook ist eine Datei aus Code- und Text-Zellen mit der Ausgabe unter jeder Zelle. Ein Kernel
hält die Variablen, der letzte Ausdruck einer Zelle wird ohne `print` gezeigt, und Zellen laufen in der
Reihenfolge, in der du sie ausführst, nicht von oben nach unten. Starte den Kernel neu und führe alle Zellen aus,
um zu prüfen, dass das Notebook funktioniert. Installiere es mit `python -m pip install jupyterlab` und starte es
mit `jupyter lab`.
