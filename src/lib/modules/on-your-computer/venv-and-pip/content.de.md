<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
</script>

Pip und die Idee einer virtuellen Umgebung kennst du aus dem Kapitel über Pakete. Jetzt richtest du sie auf
deinem eigenen Computer ein. Die Befehle auf dieser Seite sind für ein **Terminal**. Diese Seite führt sie nicht
aus, und sie in ein Panel zu tippen ist ein Fehler.

## Warum eine Umgebung pro Projekt

Stell dir zwei Projekte vor. Das alte braucht Version 1 eines Pakets, das neue Version 2. Teilen sich beide ein
Python, zerstört die Installation von Version 2 das alte Projekt. Eine **virtuelle Umgebung** löst das: Sie ist
ein Ordner mit einer eigenen Kopie der Python-Befehle und einem eigenen Platz für installierte Pakete. Was du
darin installierst, bleibt darin, andere Projekte sehen es nicht. Die Anleitung <DocLink doc="tutorial:venv" />
beschreibt die Idee, und das Standardbibliotheksmodul <DocLink doc="lib:venv" /> legt den Ordner an.

## Anlegen und einschalten

Öffne ein Terminal im Projektordner und lege eine Umgebung namens `.venv` an, der übliche Name:

```bash
python -m venv .venv
```

`python -m venv` heißt „führe das Modul `venv` mit diesem Python aus“, das `-m` kennst du von
`python -m pip` (<DocLink doc="using:option-m" />). Im Projekt erscheint der Ordner `.venv`. Das Anlegen
ändert dein Terminal noch nicht: Du musst die Umgebung **aktivieren**.

```bash
# macOS und Linux
source .venv/bin/activate

# Windows
.venv\Scripts\activate
```

Der Prompt beginnt jetzt mit `(.venv)`, daran siehst du, dass die Umgebung an ist. Ab jetzt sind `python` und
`pip` in diesem Terminal die der Umgebung. Bist du fertig, schaltest du sie aus:

```bash
deactivate
```

Das `(.venv)` verschwindet. Ein neues Terminalfenster startet ohne Umgebung, aktiviere sie also jedes Mal neu,
wenn du zum Projekt zurückkommst.

## Installieren und auflisten

Mit eingeschalteter Umgebung installierst du Pakete wie bisher und siehst nach, was da ist:

```bash
python -m pip install requests rich
python -m pip list
```

Die Liste ist in einer frischen Umgebung kurz: pip selbst und das, was du installiert hast, samt den Paketen,
die sie brauchen. Das Python in der Umgebung kennt `sys.prefix`, den Ort, an dem es liegt
(<DocLink doc="sys.prefix" />), und der ist der Ordner `.venv`, solange die Umgebung an ist.

## Die Liste teilen, nicht den Ordner

Damit jemand anderes dieselben Pakete bekommt, schreibst du die Liste in eine Datei:

```bash
python -m pip freeze > requirements.txt
```

`pip freeze` gibt jedes installierte Paket mit seiner genauen Version aus, etwa `requests==2.32.3`, und
`>` leitet den Text in die Datei statt auf den Bildschirm. Die andere Person legt ihre eigene Umgebung an und
installiert aus deiner Datei:

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

Die Datei ist einfacher Text, ein Programm kann sie also lesen. Dieses Panel hat eine `requirements.txt` mit
drei Zeilen und gibt die Paketnamen aus, ohne die Version nach dem `==`:

<PythonPanel code={examples.names} files={files.project} />

Es gibt `requests`, `rich` und `numpy` aus, je eines pro Zeile. `split("==")` schneidet eine Zeile an den zwei
Gleichheitszeichen, und Index `0` ist der Teil davor.

<Predict code={examples.predict} output={'rich 13.9.4\n'}>

Was gibt dieses Programm aus? Überlege, was `split("==")` zurückgibt und wie die beiden Namen ihre Werte
bekommen.

</Predict>

<TryThis>

- Gib im Panel den Teil nach dem `==` aus: Ändere `[0]` in `[1]`. Jede Zeile zeigt eine Version.
- Füge der `requirements.txt` des Panels eine Zeile `pandas` ohne Version hinzu. Was gibt das Programm dafür
  aus, und warum? (Es bricht mit einem `IndexError` ab: Nach einem `==` gibt es keinen Teil.)

</TryThis>

## Den Ordner nicht einchecken

Der Ordner `.venv` ist groß und an deinen Computer gebunden, er gehört also nicht in ein gemeinsames Projekt und
nicht in eine Versionsverwaltung wie git. Teile stattdessen **`requirements.txt`**: Sie ist klein, und jeder kann
daraus die Umgebung neu bauen. Nutzt du git, schreibe die Zeile `.venv/` in eine Datei namens `.gitignore`.

## VS Code und die Umgebung

VS Code muss wissen, welches Python deine Dateien ausführt. Öffne die Befehlspalette (Strg oder Cmd, Umschalt und
P), wähle **Python: Select Interpreter** und nimm das aus deinem Ordner `.venv`. Neue Terminals in VS Code
aktivieren sie dann für dich, und ein Notebook kann sie als Kernel nutzen.

## Häufige Fehler

- **Installieren ohne eingeschaltete Umgebung.** Fehlt das `(.venv)` im Prompt, installiert pip in das Python
  deines ganzen Computers. Erst aktivieren, dann installieren.
- **`pip install` statt `python -m pip install` tippen.** Bei mehreren Pythons kann ein einfaches `pip` zu einem
  anderen gehören. Die Form mit `python -m` nutzt das Python, das du meinst.
- **Den Ordner `.venv` auf einen anderen Computer kopieren.** Dort funktioniert er nicht. Kopiere
  `requirements.txt` und lege eine neue Umgebung an.
- **`pip freeze` nach einer neuen Installation vergessen.** Dann fehlt das Paket in der Datei, und die andere
  Person bekommt einen `ImportError`.

Die Anleitung <DocLink doc="installing" /> behandelt pip und Umgebungen ausführlicher, und der
Glossareintrag <DocLink doc="glossary:virtual-environment" /> gibt die kurze Definition.

**Merke:** Eine virtuelle Umgebung ist ein privater Ordner mit Paketen für ein Projekt. Lege sie mit
`python -m venv .venv` an, aktiviere sie mit `source .venv/bin/activate` (Windows: `.venv\Scripts\activate`),
installiere mit `python -m pip install` und schalte sie mit `deactivate` aus. Teile `requirements.txt`, erzeugt
mit `python -m pip freeze > requirements.txt`, nicht den Ordner `.venv`.
