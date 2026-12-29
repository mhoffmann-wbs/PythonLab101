<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Eine Python-Datei kannst du in jedem einfachen Textprogramm schreiben und im Terminal ausführen, wie die letzte
Seite gezeigt hat. Bequemer wird es in einem **Editor** für Code. Er färbt die Wörter deines Programms,
sodass Schlüsselwörter, Texte und Zahlen leicht zu unterscheiden sind. Er unterstreicht Fehler, bevor du
etwas ausführst, ergänzt Namen beim Tippen und hat eine Schaltfläche, die die Datei startet. Ein größerer
Editor mit vielen solchen Werkzeugen in einem Fenster heißt **IDE** (integrated development environment,
"integrierte Entwicklungsumgebung"). Pythons eigene Seite zum Thema ist <DocLink doc="using:editors" />.

## Visual Studio Code

**Visual Studio Code**, kurz VS Code, ist ein kostenloser Editor von Microsoft für Windows, macOS und
Linux. Die Python-Unterstützung kommt als **Erweiterung** (englisch **extension**), ein Zusatz, den du in
VS Code selbst installierst. Die Schritte:

1. Installiere zuerst Python, wie auf der Seite "Python installieren", und VS Code von code.visualstudio.com.
2. Öffne die Ansicht für Erweiterungen (die Quadrate in der Seitenleiste), suche nach **Python** und
   installiere die Erweiterung von Microsoft.
3. Wähle **Datei → Ordner öffnen** (englisch **File → Open Folder**) und nimm deinen Übungsordner. Mit einem
   Ordner statt mit einzelnen Dateien zu arbeiten, ist der Weg, auf dem VS Code deine Module findet, und die
   Dateien, die du anlegst, werden darin gespeichert.
4. Lege dort eine neue Datei an, zum Beispiel `hello.py`, und tippe deinen Code. Die Erweiterung erkennt die
   Endung `.py` und schaltet die Farben ein.

## Den Interpreter wählen

VS Code führt Python nicht selbst aus. Es startet den Interpreter, den du installiert hast, und muss wissen,
welchen, wenn dein Computer mehrere hat. Öffne die Befehlspalette mit Strg-Umschalt-P (Cmd-Umschalt-P unter
macOS), tippe **Python: Select Interpreter** und wähle den Eintrag mit der Version, die du installiert hast.
Die gewählte Version steht unten rechts im Fenster. Wird nichts aufgelistet, ist Python nicht installiert
oder wird nicht gefunden, siehe die Prüfung in "Python installieren".

## Eine Datei ausführen und das Terminal nutzen

Ist eine `.py`-Datei geöffnet, startet die Schaltfläche **Run Python File**, ein Dreieck oben rechts, sie.
VS Code öffnet unten im Fenster das **integrierte Terminal**, tippt den `python`-Befehl für dich und zeigt
dort die Ausgabe. Es ist dasselbe Terminal wie vorher, schon in deinem Ordner, und du kannst selbst Befehle
eintippen: `python hello.py`, `python -i hello.py` oder `python -m pip install requests`. Die Fehler, die du aus
dem Kapitel über Fehlermeldungen kennst, erscheinen auch dort, mit Dateiname und Zeilennummer. In VS Code
kannst du auf eine solche Stelle klicken, um zu dieser Zeile zu springen.

## Der Debugger: das Step-through für deinen eigenen Code

Das Speicher-Step-through in dieser App zeigte jeweils eine Zeile und worauf die Namen zeigten. Ein
**Debugger** tut dasselbe mit deinem eigenen Programm, und VS Code hat einen eingebaut. Probiere ihn an einem
Programm, das du kennst, der Summe dreier Zahlen:

<PythonPanel code={examples.total} />

Es gibt `12` aus. In VS Code:

1. Klicke in den Rand links neben einer Zeilennummer, zum Beispiel neben `total = total + number`. Ein
   roter Punkt erscheint: ein **Haltepunkt** (englisch **breakpoint**), eine Stelle, an der das Programm stoppt.
2. Starte das Programm mit **Run and Debug** (das Käfer-Symbol in der Seitenleiste) oder mit der
   Debug-Option neben der Run-Schaltfläche.
3. Das Programm läuft bis zum Haltepunkt und wartet, bevor diese Zeile gelaufen ist. Der Bereich
   **Variables** zeigt die Namen und ihre Werte, wie die Frames des Step-throughs.
4. **Step Over** (in der Werkzeugleiste, oder F10) führt eine Zeile aus und hält an der nächsten.
   **Continue** (F5) läuft bis zum nächsten Haltepunkt oder zum Ende.

So siehst du `total` und `number` bei jedem Durchlauf der Schleife wechseln, nur dass es jetzt dein
Programm ist, ohne die Grenze von 200 Schritten. Dieselbe Idee gibt es in reinem Python: Die
Funktion <DocLink doc="breakpoint" /> hält das Programm an dieser Stelle an und öffnet im Terminal den
Text-Debugger <DocLink doc="lib:pdb" />.

<Predict code={examples.total} output={'12\n'}>

Du setzt einen Haltepunkt auf die Zeile `print(total)` und läufst bis dorthin. Was siehst du im Bereich
Variables für `total`, und was gibt das Programm aus, wenn du fortsetzt?

</Predict>

<TryThis>

- Setze in deinem VS Code einen Haltepunkt auf die Zeile `total = total + number` und starte den Debugger.
  Der erste Halt zeigt `total` als `0` und `number` als `3`. Nach jedem Continue rücken die Werte weiter.
- Füge im Feld oben in der Schleife eine Zeile `print(total)` hinzu. Es gibt `3`, `7`, `12` und dann das
  abschließende `12` aus.

</TryThis>

## Formatieren, prüfen und andere Editoren

Die Python-Erweiterung kann Stilprobleme beim Tippen markieren und eine Datei umformatieren. Die Stilregeln
für Python sind PEP 8, dem der Code auf diesen Seiten folgt. Schau in die Einstellungen der Erweiterung oder
füge ein Werkzeug wie `ruff` hinzu, um diese Hilfe zu bekommen. Sie ist optional, und deine Programme laufen
auch ohne.

**IDLE** ist ein kleiner Editor mit REPL, der mit Python kommt, du musst also nichts weiter installieren.
Öffne ihn über das Startmenü oder den Programme-Ordner, wähle **File → New File**, schreibe ein Skript und
drücke F5 zum Ausführen. Siehe <DocLink doc="lib:idle" />. Er ist schlicht, aber für die ersten Skripte
gut genug.

Weitere beliebte Wahlen sind **PyCharm**, eine für Python gemachte IDE, und viele allgemeine Editoren mit
Python-Plugin. Sie alle erledigen dieselben Aufgaben: bearbeiten, ausführen, debuggen. Nimm, womit du dich
wohlfühlst.

## Häufige Fehler

- **Eine einzelne Datei statt eines Ordners öffnen.** Imports eigener Module und gelesene Dateien können dann
  scheitern, weil Editor und Terminal in verschiedenen Ordnern stehen. Öffne den Ordner.
- **Den falschen Interpreter gewählt.** Der Code läuft, aber mit pip installierte Module fehlen, oder die
  Version ist nicht die erwartete. Schau unten rechts nach und nutze **Python: Select Interpreter**.
- **Erwarten, dass das Programm beim Tastendruck läuft.** Nichts läuft, bis du Run klickst oder den Befehl
  tippst. Der Editor hilft dir nur beim Schreiben.
- **Das Speichern vergessen.** Das Terminal führt die Datei auf der Festplatte aus. Ungespeicherte Änderungen,
  an einem Punkt auf dem Tab zu erkennen, sind noch nicht darin. Drücke vor dem Ausführen Strg-S (Cmd-S auf
  macOS), oder schalte **Datei → Automatisch speichern** (**File → Auto Save**) ein.

**Merke:** Ein Editor färbt, prüft und startet deinen Code. Öffne in VS Code deinen Ordner, wähle den
Interpreter mit **Python: Select Interpreter** und starte Dateien mit der Run-Schaltfläche oder im
integrierten Terminal. Der Debugger ist das Step-through für deine eigenen Programme: Haltepunkt setzen,
Zeilen mit Step Over durchgehen und den Bereich Variables beobachten.
