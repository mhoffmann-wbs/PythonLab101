<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Eine Liste von Zahlen liest sich schlecht, ein Bild davon nicht. Fünf Tage Café-Umsatz sagen als
`[12, 7, 15, 9, 11]` wenig, aber als Linie siehst du den Einbruch am Dienstag und den Gipfel am Mittwoch auf
einen Blick. **matplotlib** (sprich "Mätplotlib") zeichnet solche Bilder: Liniendiagramme, Balkendiagramme,
Streudiagramme und viele mehr. Es steckt hinter den meisten Diagrammen in Python-Tutorials, und auch
pandas zeichnet seine eigenen Diagramme damit.

matplotlib gehört nicht zur Standardbibliothek. Es ist ein **Paket von Dritten**: Andere Leute schreiben
es, und du installierst es mit `python -m pip install matplotlib` in einem Terminal von PyPI. Die
Python-Felder auf dieser Seite haben es schon: Wenn du zum ersten Mal Code ausführst, der es importiert,
lädt die Seite es herunter, und das dauert ein paar Sekunden. Seine eigene Dokumentation findest du auf
matplotlib.org.

## Ein Liniendiagramm

Du importierst den Zeichenteil, `pyplot`, unter dem kurzen Namen `plt`. Dann nimmt `plt.plot(x, y)` zwei
Listen gleicher Länge (siehe <DocLink doc="list" />): die Positionen auf der waagrechten und die
Höhen auf der senkrechten Achse:

<PythonPanel code={examples.line} />

Unter der Ausgabe zeigt das Feld das Bild. `plt.plot` bereitet nur die Linie vor, und `plt.show()` zeigt das
Bild. Wo es erscheint, hängt davon ab, wo du den Code ausführst: Im Feld erscheint das Bild unter der
Ausgabe, in einem Jupyter Notebook unter der Zelle, und in einem Terminal oder Editor öffnet `plt.show()`
ein Fenster, und das Programm wartet, bis du es schließt. Der Code ist überall derselbe.

## Titel und Beschriftung

Ein Diagramm ohne Titel und Beschriftung lässt die Leser raten, was die Zahlen bedeuten. Jedes davon ist
ein Aufruf vor `plt.show()`:

<PythonPanel code={examples.labels} />

- `plt.title("...")` schreibt den Titel über das Diagramm.
- `plt.xlabel("...")` und `plt.ylabel("...")` benennen die beiden Achsen.
- `marker="o"` ist ein optionales Extra von `plt.plot`, das auf jeden Datenpunkt einen Punkt setzt. Du gibst
  es mit Namen an, wie die Schlüsselwort-Argumente, die du von Funktionen kennst.

## Ein Balkendiagramm

Für Werte, die zu Kategorien gehören und nicht zu einer Reihenfolge, passt ein Balkendiagramm besser.
`plt.bar` nimmt die Namen der Kategorien und die Höhe jedes Balkens:

<PythonPanel code={examples.bar} />

Das Bild hat einen Balken für Kaffee (36 Tassen) und einen kürzeren für Tee (18). Das `print` nach
`plt.show()` läuft trotzdem und schreibt `54`, die Summe, in die Ausgabe (in einem Terminal, sobald du das Fenster schließt): `plt.show()` ist eine normale
Codezeile, nicht das Ende des Programms.

<Predict code={examples.predict} output={'15 2\n'}>

Hier bekommt `plt.plot(cups)` nur eine Liste. matplotlib nimmt dann die Positionen 0, 1, 2, ... für die
waagrechte Achse. Was schreibt das `print`: den höchsten Wert und die Position des Gipfels?

</Predict>

<TryThis>

- Ändere im Linien-Feld den letzten Wert von `cups` und führe es erneut aus: Die Linie wird mit dem neuen
  Endpunkt neu gezeichnet.
- Rufe vor `plt.show()` zweimal `plt.plot` auf, zum Beispiel mit `[1, 2]` und `[2, 1]`: Beide Linien landen
  im selben Bild. Mit einem `plt.figure()` zwischen zwei Diagrammen beginnst du ein zweites, getrenntes Bild.
- Ersetze im Beschriftungs-Feld `marker="o"` durch `color="green"`.

</TryThis>

## Häufige Fehler

- **Zwei Listen verschiedener Länge.** `plt.plot([1, 2, 3], [4, 5])` bricht mit
  `ValueError: x and y must have same first dimension, but have shapes (3,) and (2,)` ab. Zu jeder Position
  muss es eine Höhe geben.
- **Den Import vergessen.** Ohne `import matplotlib.pyplot as plt` bricht `plt.plot(...)` mit
  `NameError: name 'plt' is not defined` ab.
- **Erwarten, dass `plt.show()` etwas ausgibt.** Es zeichnet und liefert nichts zurück. Willst du Zahlen in
  der Ausgabe, gib sie selbst mit `print` aus.
- **Im Feld nach einem Fenster suchen.** Das Feld zeigt das Bild unter der Ausgabe. Nur in einem Terminal
  oder Editor öffnet `plt.show()` ein eigenes Fenster.
- **Titel und Beschriftung weglassen.** Das Diagramm läuft auch ohne, aber niemand erkennt, was es zeigt.

**Merke:** `import matplotlib.pyplot as plt`, dann `plt.plot(x, y)` für eine Linie oder `plt.bar(names, heights)`
für Balken, `plt.title(...)`, `plt.xlabel(...)` und `plt.ylabel(...)` zum Beschriften und `plt.show()`, um
das Bild zu sehen. Die Listen brauchen dieselbe Länge. matplotlib ist ein Paket von Dritten und wird mit pip
installiert.
