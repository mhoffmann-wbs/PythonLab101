<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Bisher lief jedes Programm in einem Feld auf dieser Seite. Das ist praktisch, aber echte Programme laufen
auf deinem eigenen Computer, und dafür braucht er einen **Interpreter**: das Programm, das deinen
Python-Code liest und ausführt. Du hast ihn im ersten Kapitel kennengelernt. Python ist kostenlos, und
du bekommst es an einer Stelle, auf der offiziellen Webseite python.org. Diese Seite installiert es und
prüft, ob es funktioniert.

## Terminal, Befehle und PATH

Drei Wörter begegnen dir ab jetzt ständig.

- Ein **Terminal** ist ein Fenster, in dem du dem Computer **Befehle** tippst, statt zu klicken. Du
  schreibst eine Zeile, drückst Enter, und der Computer antwortet mit Text. Unter Windows findest du
  es über die Suche im Startmenü nach "Terminal" oder "PowerShell", unter macOS ist es die App
  "Terminal", unter Linux drückst du meist Strg-Alt-T.
- Ein **Befehl** (englisch **command**) ist eine Zeile wie `python --version`. Das erste Wort ist der Name
  eines Programms, der Rest sind zusätzliche Angaben dafür, hier die Option `--version`.
- Tippst du den Namen eines Programms, sucht der Computer es in einer Liste von Ordnern, dem **PATH**.
  Steht der Ordner mit Python auf dieser Liste, funktioniert `python` überall. Steht er nicht darauf,
  meldet das Terminal, dass es den Befehl nicht kennt.

## Installieren

Lade den Installer für dein System von python.org herunter, im Bereich "Downloads". Wähle eine Version
ab 3.14.

**Windows.** Starte den Installer. Setze auf der ersten Seite das Häkchen bei **Add python.exe to PATH**,
bevor du weitergehst. Damit kommt Python auf den PATH, und das Terminal findet es. Der Installer legt
außerdem den **`py`-Launcher** an, ein kleines Programm namens `py`, das ein installiertes Python startet.
Windows bietet Python auch über den Microsoft Store an. Das funktioniert ebenfalls; die Befehle unten sind
dieselben.

**macOS.** Starte das Installationspaket von python.org und klicke dich durch. Auf einem Mac heißt der
Befehl `python3`, nicht `python`.

**Linux.** Python ist meist schon installiert. Falls nicht, installierst du es mit der Paketverwaltung,
zum Beispiel `sudo apt install python3` unter Debian und Ubuntu. Der Befehl heißt `python3`.

Die Einzelheiten unterscheiden sich zwischen den Versionen etwas, daher lohnt es sich, die Anleitungen
griffbereit zu haben: <DocLink doc="using:windows" />, <DocLink doc="using:mac" />
und <DocLink doc="using:unix" />. Die Übersicht ist <DocLink doc="using" />.

## Die Installation prüfen

Öffne ein **neues** Terminal (eines, das während der Installation offen war, kennt die Änderungen nicht)
und frage Python nach seiner Version. Nimm die Zeile, die zu deinem System passt:

```bash
python --version
python3 --version
py --version
```

Unter Windows tippst du die erste oder die dritte Zeile, unter macOS und Linux die zweite. Die Antwort ist
eine Zeile wie `Python 3.14.0` mit den Nummern der installierten Version. Siehst du eine Version ab 3.14,
bist du fertig.

Meldet das Terminal, dass es den Befehl nicht findet, steht Python entweder nicht auf dem PATH (unter
Windows: den Installer noch einmal starten und das Häkchen setzen) oder das Terminal wurde vor der
Installation geöffnet. Probiere auch die beiden anderen Namen. Manche Systeme kennen nur einen davon.

Du kannst Python auch aus einem Programm heraus fragen. Das Modul <DocLink doc="lib:sys" /> enthält
Angaben über den laufenden Interpreter, und `sys.version_info` ist ein Tupel, dessen erste zwei Einträge
die Haupt- und die Nebennummer sind. Dieses Feld läuft in deinem Browser, und die Antwort zeigt, welche
Version diese Seite benutzt:

<PythonPanel code={examples.version} />

Es gibt `(3, 14)` aus. Auf deinem Computer gibt dasselbe Programm die Version aus, die du installiert
hast. Daneben gibt es `sys.version`, einen langen Text mit den Details des Builds,
siehe <DocLink doc="sys.version" />. Sein Text unterscheidet sich zwischen Installationen, verlasse dich also auf
`version_info`, wenn ein Programm die Version braucht.

<Predict code={examples.version} output={'(3, 14)\n'}>

Das Feld schneidet die ersten zwei Einträge von `sys.version_info`
heraus. Was gibt es aus?

</Predict>

<TryThis>

- Öffne ein Terminal auf deinem Computer und führe den Versionsbefehl für dein System aus. Notiere die Antwort.
- Ändere das Feld in `print(sys.version_info[0])`. Es gibt nur die Hauptnummer aus, `3`.

</TryThis>

## Häufige Fehler

- **Unter Windows "Add python.exe to PATH" nicht angehakt.** Der Installer läuft durch, aber das Terminal
  findet `python` nicht. Starte den Installer neu und setze das Häkchen, oder nimm `py`.
- **Der falsche Name.** Unter macOS und den meisten Linux-Systemen gibt es vielleicht kein `python`, aber
  `python3`. Unter Windows kann `python3` den Microsoft Store öffnen. Scheitert ein Name, probiere die anderen.
- **In einem alten Terminal prüfen.** Ein Terminal, das während der Installation offen war, behält seinen
  alten PATH. Schließe es und öffne ein neues.
- **`python --version` in ein Python-Feld tippen.** Das ist ein Befehl für das Terminal. In Python ist es
  ein `SyntaxError`.

**Merke:** Python kommt von python.org. Ein Terminal ist der Ort, an dem du Befehle tippst, und der PATH ist
die Liste von Ordnern, in der es nach Programmen sucht. Prüfe die Installation mit `python --version`,
`python3 --version` oder `py --version` und achte auf 3.14 oder neuer.
