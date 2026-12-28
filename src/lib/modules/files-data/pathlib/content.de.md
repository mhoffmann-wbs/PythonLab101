<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
	import specs from './traces.ts';
	import traces from './traces.generated.json';
</script>

Du führst einen Ordner mit Tagesprotokollen, eine kleine Datei pro Tag mit der Zahl der Schritte,
die du gelaufen bist. Um sie zu addieren, muss ein Programm sagen, **wo** jede Datei liegt. Das
Modul `pathlib` der Standardbibliothek (siehe <DocLink doc="lib:pathlib" />) ist dafür gemacht: Es
beschreibt Orte und liest, schreibt und listet Dateien darin auf. Du lädst es wie in den vorigen
Modulen mit `from pathlib import Path`.

## Was ein Pfad ist

Ein **Pfad** nennt, wo eine Datei liegt: die Ordner, in denen sie steckt, von außen nach innen,
und dann ihren Namen, etwa `logs/monday.txt` (die Datei `monday.txt` im Ordner `logs`). Ein Ordner
in einem Ordner fügt vorn einfach einen weiteren Namen hinzu. Es gibt zwei Arten:

- Ein **relativer** Pfad beginnt in dem Ordner, in dem das Programm läuft, seinem
  **Arbeitsverzeichnis**. `logs/monday.txt` heißt: "der Ordner `logs` neben mir, darin
  `monday.txt`". In den Python-Feldern unten ist das der Ordner, der über dem Code steht.
- Ein **absoluter** Pfad beginnt ganz oben im Dateisystem des Computers und nennt jeden Ordner auf
  dem Weg. Er funktioniert nur auf dem Computer, für den er geschrieben wurde.

Die Beispiele hier benutzen nur relative Pfade, sie laufen also überall.

`Path("logs/monday.txt")` erzeugt einen **Path**, einen eigenen Wert, der so einen Ort darstellt.
Er ist ein Objekt wie die Datumswerte des vorigen Kapitels, mit Attributen und Methoden. Einen
Path zu erzeugen berührt die Festplatte nicht: Die Datei muss nicht existieren.

## Zusammenfügen und zerlegen

Der Operator `/` fügt einen Path und einen Text zu einem längeren Path zusammen:
`Path("logs") / "monday.txt"`. Er nimmt das Trennzeichen, das dein Betriebssystem verlangt, das
Programm läuft also unter Windows, macOS und Linux gleich. Ein von Hand in Text getipptes `"/"`
oder `"\\"` tut das nicht. `print` eines Paths zeigt den Pfad, `repr` zeigt den Typ. Die Felder
hier laufen auf einem Linux-ähnlichen System, dort ist der Typ `PosixPath`; unter Windows
sähest du `WindowsPath`.

Diese Attribute zerlegen einen Pfad (siehe <DocLink doc="pathlib.PurePath.name" />,
dazu <DocLink doc="pathlib.PurePath.stem" /> und <DocLink doc="pathlib.PurePath.suffix" />):

- `.name` ist der letzte Teil mit Endung: `monday.txt`.
- `.stem` ist der Name ohne Endung: `monday`.
- `.suffix` ist die Endung mit Punkt: `.txt`.
- `.parent` ist der Pfad ohne den letzten Teil: `logs`.

<PythonPanel code={examples.parts} />

Die Ausgabe ist `logs/monday.txt`, dann `PosixPath('logs/monday.txt')`, dann `monday.txt`, dann
`monday .txt` und zuletzt `logs`.

## Fragen, lesen und schreiben

Einige Methoden arbeiten mit dem echten Dateisystem. Die Felder starten mit einem Ordner `logs`,
der über dem Code angezeigt wird.

- `.exists()` ist `True`, wenn an diesem Pfad etwas liegt (<DocLink doc="pathlib.Path.exists" />),
  `.is_file()`, wenn es eine Datei ist, und `.is_dir()`, wenn es ein Ordner ist.
- `.read_text(encoding="utf-8")` gibt den ganzen Inhalt einer Datei als einen String zurück
  (<DocLink doc="pathlib.Path.read_text" />).
- `.write_text(text, encoding="utf-8")` schreibt den Text und gibt zurück, wie viele Zeichen es
  geschrieben hat (<DocLink doc="pathlib.Path.write_text" />). Eine vorhandene Datei wird
  **ersetzt**, eine fehlende angelegt.

Zusammen tun sie, was `with open(...)` in den vorigen Modulen tat, in je einer Zeile. Für eine
ganze Datei auf einmal sind sie die kürzere Wahl. `with open(...)` bleibt der Weg, eine Datei
Zeile für Zeile durchzugehen.

<PythonPanel code={examples.readwrite} files={files.steps} />

Die erste Zeile gibt `True True` aus: `logs` existiert und ist ein Ordner. Dann der Inhalt vom
Montag, `4200`, dann `False`, denn einen Freitag gibt es noch nicht. `write_text` gibt `5` zurück
(vier Ziffern und der Zeilenumbruch), die letzte Zeile gibt `True` aus, und das Feld listet
`logs/friday.txt` als Datei auf, die das Programm geschrieben hat.

## Ordner und Dateilisten

`folder.iterdir()` liefert die Pfade in einem Ordner (<DocLink doc="pathlib.Path.iterdir" />).
`folder.glob("*.txt")` liefert nur die, die zu einem Muster passen, wobei `*` für beliebigen Text
steht (<DocLink doc="pathlib.Path.glob" />). Python verspricht für beide keine Reihenfolge, setze
sie also in <DocLink doc="sorted" />, das eine Liste in fester Reihenfolge ergibt. Pfade, die
gleich beginnen, werden nach dem Namen sortiert.

Auch `open()` nimmt einen Path an, alles aus den Dateimodulen funktioniert also mit den Pfaden,
die du baust.

<PythonPanel code={examples.listing} files={files.steps} />

Die Schleife gibt `logs/monday.txt`, `logs/notes.md` und `logs/tuesday.txt` aus, je eine pro
Zeile. Die Liste mit `glob` enthält nur die beiden `.txt`-Dateien als `PosixPath`-Werte, und die
letzte Zeile gibt `4200` aus.

Einen Ordner legst du mit `.mkdir()` an (<DocLink doc="pathlib.Path.mkdir" />). Mit
`exist_ok=True` passiert nichts, wenn der Ordner schon da ist. Mit `parents=True` werden auch
fehlende Ordner auf dem Weg angelegt.

<PythonPanel code={examples.mkdir} />

Der Ordner `reports` wird einmal angelegt, der zweite Aufruf ändert nichts, und das Programm gibt
`reports/week.txt` aus.

## Schritt für Schritt

Drücke → oder **Abspielen**, um die Schritte aller `.txt`-Dateien in `logs` zu addieren.

<StepPlayer spec={specs.total} trace={traces.traces.total} />

Achte auf diese Schritte:

- `Path("logs").glob("*.txt")` findet `monday.txt` und `tuesday.txt`; `notes.md` passt nicht.
  `sorted` bringt sie in Reihenfolge.
- In jeder Runde zeigt `path` auf ein **Path-Objekt** im Speicher, dargestellt als
  `PosixPath('logs/…')`. Der Dateiname steckt im Objekt. Der Inhalt kommt erst ins Programm, wenn
  `read_text` ihn als Text zurückgibt.
- `text` ist `'4200\n'`, ein String mit Zeilenumbruch am Ende. `int(text)` ignoriert den
  Leerraum um die Ziffern, `total` wird also `4200`, dann `10300`.
- Nach der zweiten Runde endet die Schleife, und `print(total)` zeigt `10300`.

<Predict code={examples.predict} files={files.steps} output={"['notes']\n3\n"}>

Der Ordner enthält `monday.txt`, `tuesday.txt` und `notes.md`. Was zeigen die beiden Ausgaben: die
Liste der Stems der `.md`-Dateien und die Zahl der Pfade, die `glob("*")` findet?

</Predict>

<TryThis>

- Klicke im Step-through auf **Edit code** und ändere `"*.txt"` in `"*"`. Die Schleife liest nun
  auch `notes.md`, und `int("Rain on Tuesday.\n")` bricht mit einem `ValueError` ab.
- Ändere `"*.txt"` in `"t*"`. Nur `tuesday.txt` passt, und die Summe ist `6100`.

</TryThis>

## Häufige Fehler

- **Pfade aus Text zusammenkleben.** `"logs" + "/" + "monday.txt"` klappt nur mit dem richtigen
  Trennzeichen, und `"logs" / "monday.txt"` bricht ab mit
  `TypeError: unsupported operand type(s) for /: 'str' and 'str'`. Beginne mit einem Path:
  `Path("logs") / "monday.txt"`.
- **Sich auf die Reihenfolge der Liste verlassen.** `iterdir()` und `glob()` dürfen Dateien in
  beliebiger Reihenfolge liefern, und sie kann auf verschiedenen Computern abweichen. Nimm
  `sorted(...)`, wenn die Reihenfolge zählt.
- **Ein relativer Pfad aus einem anderen Ordner.** Ein Programm, das woanders läuft, hat ein
  anderes Arbeitsverzeichnis, und `Path("logs/monday.txt").read_text(...)` bricht mit
  dem Fehler <DocLink doc="FileNotFoundError" /> ab. Prüfe den Ordner, in dem das Programm läuft.
- **Einen Ordner lesen.** `Path("logs").read_text(encoding="utf-8")` bricht mit
  `IsADirectoryError` ab: Ein Ordner hat keinen Text. Für einen Ordner nimmst du `iterdir()` oder
  `glob()`.
- **Einen Ordner anlegen, den es schon gibt.** Das zweite `Path("logs").mkdir()` bricht mit
  `FileExistsError` ab. Schreibe `mkdir(exist_ok=True)`.

**Merke:** Ein `Path` nennt, wo eine Datei liegt, und `/` fügt Ordner und Namen auf jedem System
zusammen. `.name`, `.stem`, `.suffix` und `.parent` zerlegen ihn, `.read_text` und `.write_text`
lesen und ersetzen eine ganze Datei, `.mkdir(exist_ok=True)` legt einen Ordner an, und
`sorted(folder.glob("*.txt"))` listet Dateien in fester Reihenfolge auf.
