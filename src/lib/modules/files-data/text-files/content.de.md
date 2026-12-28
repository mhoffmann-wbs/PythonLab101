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

Alles, was dein Programm in Variablen hält, ist weg, wenn es endet. Eine Einkaufsliste, die morgen
noch da sein soll, muss irgendwo liegen, was das Programm überdauert: in einer **Datei**, einem
benannten Stück Text (oder anderer Daten) auf der Festplatte. Dieses Modul behandelt
**Textdateien**, die du in einem einfachen Editor öffnen könntest. Python liest und schreibt sie
über ein **Dateiobjekt**, ein Objekt, das für eine geöffnete Datei steht
(siehe <DocLink doc="glossary:file-object" />).

Die Panels auf dieser Seite arbeiten mit einem kleinen Ordner. Die Dateien darin stehen über dem
Code, und nach einem Lauf zeigt das Panel auch die Dateien, die das Programm geschrieben oder
geändert hat.

## Eine Datei öffnen

`open("shopping.txt", encoding="utf-8")` (siehe <DocLink doc="open" />) öffnet die Datei mit diesem
Namen und gibt ein Dateiobjekt zurück. Text liegt auf der Festplatte als Bytes, und die
**Kodierung** (encoding) legt fest, welche Bytes für welche Zeichen stehen. `"utf-8"` ist die
verbreitete Wahl, die alle Sprachen abdeckt. Gib sie jedes Mal an: Ohne sie nimmt Python eine
Voreinstellung, die sich von Computer zu Computer unterscheiden kann, und dasselbe Programm liest
dieselbe Datei dann womöglich anders.

Eine geöffnete Datei muss wieder geschlossen werden. Das übernimmt die **`with`-Anweisung**: Im
eingerückten Block ist die Datei offen, und Python schließt sie am Ende des Blocks, auch wenn ein
Fehler den Block vorzeitig beendet (siehe <DocLink doc="reference:with" />). `with open(...) as f:`
gibt dem Dateiobjekt den Namen `f`. Danach ist `f.closed` `True`.

## Eine ganze Datei lesen

Die Methode `f.read()` gibt den ganzen Inhalt als **einen String** zurück. Die Zeilenumbrüche
stecken darin als `"\n"`-Zeichen (die Schreibweise für eine neue Zeile).

<PythonPanel code={examples.read} files={files.shopping} />

Die Ausgabe ist `'milk\neggs\nflour\n'` (das `repr`, das das `\n` zeigt, statt eine neue Zeile zu
beginnen), dann `16` (die Anzahl der Zeichen, jedes `\n` zählt als eins), dann `True`: Nach dem
Block ist die Datei geschlossen. Die Dateimethoden sind in <DocLink doc="tutorial:file-methods" />
beschrieben.

## Zeile für Zeile lesen

Ein Dateiobjekt lässt sich in einer `for`-Schleife benutzen: Jede Runde liefert die **nächste
Zeile** als String. Jede Zeile **behält ihr `"\n"` am Ende**, also ist `"milk\n"` nicht gleich
`"milk"`. Schneide es mit `line.strip()` ab (siehe <DocLink doc="str.strip" />), das Leerraum an
beiden Enden entfernt, oder mit `line.rstrip("\n")`. Drücke → oder **Play**, um die Einkaufsliste
in eine Liste zu lesen.

<StepPlayer spec={specs.lines} trace={traces.traces.lines} />

Achte auf diese Schritte:

- `items = []` beginnt mit einer leeren Liste.
- `open(...)` erzeugt das Dateiobjekt. Es erscheint im Speicher, und `f` zeigt darauf. Sein Text
  ist Pythons eigene Beschreibung: Dateiname, Modus `'r'` (für **r**ead, lesen) und Kodierung.
- Die `for`-Zeile fragt die Datei nach der nächsten Zeile. `line` hält einen **neuen**
  String, `'milk\n'`, an dem der Zeilenumbruch noch hängt (kurze Strings stehen direkt neben dem Namen).
- `line.strip()` macht einen weiteren neuen String, `'milk'`, und `append` legt ihn in `items`. Die
  Liste wächst pro Runde um einen String, und in der nächsten Runde hält `line` die nächste Zeile.
- Sind die Zeilen aufgebraucht, endet die Schleife und mit ihr der `with`-Block. Hier schließt
  Python die Datei.
- `print(items)` zeigt `['milk', 'eggs', 'flour']`, ohne jedes `\n`. `print(f.closed)` zeigt
  `True`. Der Name `f` gibt es nach dem Block noch, aber die Datei dahinter ist geschlossen.

`f.readlines()` gibt alle Zeilen auf einmal als Liste zurück, jeweils mit dem `"\n"`, aber die
Schleife ist meist der einfachere Weg.

## Schreiben und anhängen

Das zweite Argument von `open` ist der **Modus**. Ohne ihn gilt `"r"`, lesen. Zum Schreiben:

- `"w"` (**w**rite) **erzeugt** die Datei, wenn es sie nicht gibt, und **leert** sie, wenn es sie
  gibt.
- `"a"` (**a**ppend, anhängen) erzeugt sie bei Bedarf und fügt am **Ende** des Vorhandenen an.

`f.write(text)` legt den Text in die Datei und gibt zurück, wie viele Zeichen es geschrieben hat.
Es fügt **keinen Zeilenumbruch** hinzu: Schreibe das `"\n"` selbst. `print("second", file=f)` ist
eine Alternative, die den Text und ein `"\n"` schreibt, genau wie `print` auf dem Bildschirm.

<PythonPanel code={examples.write} />

Das Programm gibt `5` aus (die Zeichen von `"first"`), dann `'first\nsecond\n'`: Der erste Block hat
`log.txt` mit `first` und einem Zeilenumbruch angelegt, der zweite hat `second` und einen
Zeilenumbruch angehängt, und der dritte hat die Datei zurückgelesen. Ein einzelnes
`f.write("\n")` gibt in einem Skript nichts aus, ausgegeben wird nur die gemerkte Zahl `count`.

## Eine Datei, die es nicht gibt

Wer eine Datei liest, die nicht da ist, bekommt einen <DocLink doc="FileNotFoundError" />. Die
Meldung nennt die Datei:
`FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt'`. Das ist eine Ausnahme wie
im Modul zu try/except, du kannst sie also abfangen:

<PythonPanel code={examples.missing} />

Das Programm gibt `Could not read: [Errno 2] No such file or directory: 'missing.txt'` aus. Der
Dateiname wird im Arbeitsordner des Programms gesucht, ein Tippfehler im Namen oder eine Datei in
einem anderen Ordner führt also zum selben Fehler. Der Modus `"w"` scheitert so nicht, er legt die
Datei an.

<Predict code={examples.predict} files={files.shopping} output={"16 0\n''\n"}>

Die Datei wird im selben Block zweimal gelesen. Was geben die beiden Zeilen aus: die Längen von
`first` und `second`, und dann `second` als `repr`?

</Predict>

<TryThis>

- Klicke im Step-through auf **Edit code** und ersetze `line.strip()` durch `line`. Die Liste
  enthält nun `'milk\n'`, `'eggs\n'` und `'flour\n'`.
- Nimm stattdessen `line.strip().upper()`. Die Liste enthält `'MILK'`, `'EGGS'` und `'FLOUR'`.

</TryThis>

## Häufige Fehler

- **Das `"\n"` beim Schreiben vergessen.** `f.write("milk")` und danach `f.write("eggs")` legt
  `milkeggs` in eine Zeile. Füge `"\n"` hinzu oder nimm `print(..., file=f)`.
- **Eine Datei mit Inhalt mit `"w"` öffnen.** Die Datei wird in dem Moment geleert, in dem sie
  geöffnet wird, noch vor dem ersten Schreiben. Zum Anhängen am Ende nimm `"a"`.
- **Eine Datei zweimal lesen.** Nach `f.read()` steht das Dateiobjekt am Ende, ein zweites
  `f.read()` gibt also den leeren String `''` zurück, wie im Predict oben. Öffne die Datei neu oder
  behalte das erste Ergebnis in einer Variablen.
- **Eine Zeile mit einem Wort vergleichen.** `line == "milk"` ist bei `"milk\n"` `False`. Vergleiche
  `line.strip() == "milk"`.
- **Die Datei nach dem Block benutzen.** `f.read()` nach dem `with`-Block bricht mit
  `ValueError: I/O operation on closed file.` ab. Lies im Block.
- **`encoding="utf-8"` weglassen.** Auf deinem Computer geht es, auf einem anderen werden womöglich
  andere Zeichen gelesen oder geschrieben.

**Merke:** `with open(name, encoding="utf-8") as f:` öffnet eine Datei und schließt sie am Ende des
Blocks. `f.read()` gibt den ganzen Text, `for line in f` gibt die Zeilen mit ihrem `"\n"` (mit
`strip()` abschneiden). Der Modus `"w"` erzeugt oder leert, `"a"` hängt an, und `write` fügt keinen
Zeilenumbruch hinzu. Eine fehlende Datei ist ein `FileNotFoundError`, den `try`/`except` abfangen
kann.
