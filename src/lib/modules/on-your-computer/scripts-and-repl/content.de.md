<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Mit installiertem Python kannst du auf deinem Computer tun, was bisher die Felder für dich getan haben:
ein Skript ausführen und mit dem Interpreter sprechen. Beide Wege kennst du aus dem Kapitel über den
Interpreter: Ein **Skript** ist eine Datei, die von oben nach unten läuft, und die **REPL** ist die
interaktive Eingabe. Diese Seite zeigt die Befehle. Sie gehören in ein Terminal, wie es in "Python
installieren" beschrieben ist. Die Befehle benutzen `python`; unter macOS und Linux schreibst du `python3`,
und unter Windows geht auch `py`.

## Ein Skript ausführen

1. Lege einen Ordner für deine Übungsdateien an, zum Beispiel `python-practice`, in deinen Dokumenten.
2. Erstelle darin eine Textdatei `hello.py` mit dieser einen Zeile und speichere sie:

```python
print("Hello, world!")
```

3. Öffne ein Terminal und gehe in den Ordner. Der Befehl **`cd`** (change directory, "Ordner wechseln")
   bringt das Terminal in einen Ordner, und `dir` unter Windows oder `ls` unter macOS und Linux zeigt, was
   darin liegt:

```bash
cd Documents/python-practice
ls
python hello.py
```

Die letzte Zeile gibt die Datei `hello.py` an den Interpreter. Er gibt `Hello, world!` aus und gibt dir die
Eingabe zurück. Python sucht die Datei in dem Ordner, in dem das Terminal steht, deshalb kommt zuerst
das `cd`. Meldet Python, dass es die Datei nicht öffnen kann, steht das Terminal in einem anderen Ordner.

## Die REPL

Tippst du nur `python`, ohne Dateinamen, startet der Interpreter interaktiv:

```bash
python
```

Er zeigt die Eingabe `>>>` und wartet, wie im Kapitel über den Interpreter: Du tippst eine Zeile, er führt sie
aus, zeigt Werte an und wartet auf die nächste. Zum Beenden tippst du `exit()` und drückst Enter, oder du
drückst Strg-D (macOS und Linux) bzw. Strg-Z und dann Enter (Windows). Die
Tutorial-Seite <DocLink doc="tutorial:interactive" /> beschreibt sie.

Oft willst du beides: ein Skript ausführen und sich danach in seinen Namen umsehen. Das leistet die Option
`-i`. Sie führt das Skript aus und bleibt danach in der REPL, mit allen Namen des Skripts:

```bash
python -i hello.py
```

## Kommandozeilenargumente

Ein Befehl kann nach seinem Namen weitere Wörter bekommen, **Argumente** genannt. Python legt sie in
eine Liste **`sys.argv`** (von "argument vector"), im Modul <DocLink doc="lib:sys" />. Der erste Eintrag ist
der Name des Skripts, die folgenden sind die Argumente, immer als Text. Hier ein Skript `greet.py`, das den
Namen begrüßt, den du angibst:

```python
import sys

name = sys.argv[1]
print("Hello,", name)
```

Du startest es mit dem Namen hinter dem Dateinamen:

```bash
python greet.py Ada
```

Es gibt `Hello, Ada` aus. In `sys.argv` steht die Liste `['greet.py', 'Ada']`, also ist `sys.argv[1]` gleich
`'Ada'`. Ein Name mit Leerzeichen kommt in Anführungszeichen, `python greet.py "Ada Lovelace"`, damit er als
ein Argument zählt. Auch `python add.py 2 3` liefert dir die Texte `'2'` und `'3'`: Wandle sie zuerst mit
`int` um, wie bei `input()`.

Die Felder auf dieser Seite laufen ohne Argumente, und für sie ist `sys.argv` so gesetzt, als hättest du `main.py` gestartet. Dieses Feld
zeigt, wie die Liste dann aussieht:

<PythonPanel code={examples.argv} />

Die Liste hat einen Eintrag, den Namen des Programms, `main.py`, also ergibt `len` den Wert `1`. Genauso ist
`sys.argv`, wenn du auf deinem Computer ein Skript ohne Argumente startest: Die Liste enthält immer
mindestens den Namen des Skripts. Die Referenzseite ist <DocLink doc="sys.argv" />.

<Predict code={examples.argv} output={"['main.py']\n1\n"}>

Es wurden keine Argumente übergeben. Was geben die beiden Zeilen aus?

</Predict>

## Ein Modul mit -m starten

Python kann auch ein Modul über seinen Namen statt über einen Dateinamen starten, mit der Option `-m`:

```bash
python -m greet Ada
```

Das sucht das Modul `greet` so, wie es ein `import` täte, und führt es als Hauptprogramm aus. Dafür ist das
`__name__ == "__main__"` aus dem Kapitel über Module da, und deshalb werden die Werkzeuge, die mit Python
kommen, so gestartet, etwa `python -m pip`. Die Option steht in <DocLink doc="using:option-m" />,
und <DocLink doc="tutorial:modules-as-scripts" /> zeigt, wie ein Modul zugleich importiert und ausgeführt
werden kann. Alle Optionen des Befehls stehen in <DocLink doc="using:cmdline" />.

<TryThis>

- Erstelle `hello.py` wie beschrieben, führe es aus, ändere dann den Text und führe es noch einmal aus.
- Schreibe `greet.py` und führe `python greet.py` ohne Namen aus. Du bekommst einen Fehler, siehe unten.
- Tippe in der REPL `2 ** 10` und drücke Enter. Beende sie mit `exit()`.

</TryThis>

## Häufige Fehler

- **`python hello.py` in der REPL tippen.** An der Eingabe `>>>` liest Python Python, keine
  Terminal-Befehle, und die Zeile ist ein `SyntaxError`. Beende die REPL vorher mit `exit()`.
- **Im falschen Ordner sein.** `python hello.py` sucht im aktuellen Ordner. Wechsle mit `cd` dorthin und
  prüfe mit `ls` oder `dir`, dass die Datei aufgelistet wird.
- **Als `hello.py.txt` speichern.** Manche Editoren hängen `.txt` an den Namen. Prüfe, dass die Datei
  wirklich auf `.py` endet.
- **`greet.py` ohne Argument starten.** Dann gibt es `sys.argv[1]` nicht, und der Lauf bricht mit
  `IndexError: list index out of range` ab.
- **Mit Argumenten rechnen.** Argumente sind Text, daher ist `sys.argv[1] + sys.argv[2]` für `2` und `3`
  gleich `'23'`.

**Merke:** `python hello.py` führt ein Skript im aktuellen Ordner aus, `python` allein öffnet die REPL, und
`python -i` macht beides. Zusätzliche Wörter in der Kommandozeile kommen als Text in `sys.argv` an, der
Name des Skripts zuerst. `python -m name` führt ein Modul als Hauptprogramm aus.
