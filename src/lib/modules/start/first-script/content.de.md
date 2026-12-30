<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Ein Programm ist eine Liste von Anweisungen. Du schreibst sie als Textzeilen, und Python führt sie
nacheinander aus, von der obersten Zeile bis zur untersten. Hier ist ein ganzes Programm mit drei
Anweisungen und einer Notiz oben:

<PythonPanel code={examples.hello} />

Klick auf **Im Browser ausführen**. Unter dem Code erscheint die Ausgabe: zwei Textzeilen und die
Zahl 42.

Was passiert ist, Zeile für Zeile:

- Die erste Zeile beginnt mit `#`. Alles nach einem `#` ist ein **Kommentar**, eine Notiz für die
  Menschen, die den Code lesen. Python überspringt ihn.
- `print("Hello!")` ist eine Anweisung: Rufe die Funktion <DocLink doc="print" /> auf und gib ihr
  den Text `"Hello!"`. Eine **Funktion** ist ein benanntes Stück Arbeit; die Klammern hinter ihrem
  Namen heißen „mach das jetzt, mit diesem Wert“.
- Text in Anführungszeichen ist ein **String**. Die Anführungszeichen markieren, wo der Text
  beginnt und endet; sie werden nicht mit ausgegeben.
- `print(7 * 6)` hat keine Anführungszeichen. Python rechnet erst `7 * 6` aus und gibt dann das
  Ergebnis aus, `42`.

<TryThis>

- Ändere den Text in der zweiten Zeile und führe das Programm erneut aus.
- Setz die Rechnung in Anführungszeichen: `print("7 * 6")`. Jetzt gibt Python den Text so aus, wie
  er ist, `7 * 6`, statt zu rechnen.
- Lösch in einer Zeile die schließende Klammer und führe den Code aus. Python startet gar nicht
  erst und meldet einen `SyntaxError`: Es kann die Zeile nicht lesen. Kapitel 0 kommt auf
  Fehlermeldungen zurück.

</TryThis>

## Mehrere Werte in einem print

`print` nimmt mehr als einen Wert. Trenn sie mit Kommas, dann gibt es sie in einer Zeile aus, mit
je einem Leerzeichen dazwischen. Ein `print()` ohne Inhalt gibt eine leere Zeile aus.

<PythonPanel code={examples.several} />

`3 + 0.5` erscheint als `3.5`: Python hat es vor der Ausgabe ausgerechnet, wie vorhin. Python
schreibt Dezimalzahlen mit Punkt, auch im deutschen Text dieser App.

<TryThis>

- Vertausch die ersten beiden Zeilen. Auch die Ausgabe ändert ihre Reihenfolge: Die Reihenfolge der
  Zeilen ist die Reihenfolge der Arbeit.
- Füg `print("Done")` als letzte Zeile hinzu.

</TryThis>

## Was dazwischen und danach kommt

`print` setzt ein Leerzeichen zwischen die Werte und beginnt am Ende eine neue Zeile. Beides sind
Einstellungen, die du ändern kannst. Schreib sie in die Klammern, nach den Werten, als Namen, `=` und
einen Text: `sep="-"` (von **sep**arator, Trennzeichen) sagt, was zwischen die Werte kommt, und
`end="..."` sagt, was nach dem letzten kommt. Ein Wert, der so mit einem Namen übergeben wird, ist ein
**Schlüsselwortargument** (keyword argument); Kapitel 7 zeigt mehr davon.

<PythonPanel code={examples.sepEnd} />

Die Ausgabe hat drei Zeilen:

- `2026-12-30`: Der Strich ersetzt die Leerzeichen zwischen den drei Werten.
- `Loading...done`: Das erste `print` endet mit `...` statt mit einer neuen Zeile, also schreibt das
  nächste `print` in derselben Zeile weiter.
- `abc`: `sep=""` ist der leere Text, also kleben die Werte aneinander.

<Predict code={examples.predict} output={'x+y=z\n'}>

Beide Einstellungen auf einmal, dann ein zweites `print`. Was erscheint?

</Predict>

<TryThis>

- Nimm `sep="\n"` in der ersten Zeile. `\n` steht für einen Zeilenumbruch, also bekommt jeder Wert
  eine eigene Zeile.
- Probier `print("hello", sep="-")` aus. Bei einem einzigen Wert gibt es kein Dazwischen, also ändert
  `sep` nichts.

</TryThis>

**Merke:** Ein Programm führt seine Zeilen von oben nach unten aus. `print(...)` zeigt Werte an;
Text steht in Anführungszeichen, Rechnungen nicht. `sep=` legt fest, was zwischen die Werte kommt,
`end=`, was danach kommt. Kommentare beginnen mit `#` und sind nur für Menschen.
