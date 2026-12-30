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

Ein Obststand führt ein Protokoll darüber, was er verkauft hat: die Frucht und die Kilos.
Tabellenprogramme können eine solche Tabelle als **CSV-Datei** exportieren (**c**omma-**s**eparated
**v**alues, durch Kommas getrennte Werte): eine reine Textdatei mit einer Tabellenzeile pro Zeile
und den Werten einer Zeile durch Kommas getrennt. Meist ist die erste Zeile die **Kopfzeile**
(engl. header) mit den Namen der Spalten:

```text
fruit,kilos
apple,3
pear,2
plum,4
```

Weil es nur Text ist, könntest du die Datei wie im vorigen Modul mit `open()` öffnen und die Zeilen
lesen. Das Standardbibliotheksmodul `csv` (siehe <DocLink doc="lib:csv" />) übernimmt das Zerlegen
für dich, und zwar richtig.

## Warum nicht von Hand zerlegen?

`split(",")` kennst du schon (<DocLink doc="str.split" />). Es klappt, bis ein Wert selbst ein Komma
enthält. Eine CSV-Datei schützt einen solchen Wert mit doppelten Anführungszeichen:
`"Berlin, Germany"` ist **ein** Wert. `split` weiß nichts von Anführungszeichen.

<PythonPanel code={examples.split} files={files.people} />

Die zweite Zeile der Datei ist `Ada,"Berlin, Germany"`, und `split(",")` zerschneidet sie in drei
Stücke, `'Ada'`, `'"Berlin'` und `' Germany"'`, mit den Anführungszeichen noch daran. Die Tabelle
hat zwei Spalten, du bekommst aber drei Werte.

## csv.reader: Zeilen als Listen

`csv.reader(f)` (<DocLink doc="csv.reader" />) nimmt eine geöffnete Datei und liefert dir die
Zeilen nacheinander, jede als **Liste von Strings**. Die Kopfzeile ist eine Zeile wie jede andere.
Die eingebaute Funktion <DocLink doc="next" /> holt eine Zeile aus dem Reader; nach `header = next(reader)` beginnt die
`for`-Schleife also bei der ersten Datenzeile. Öffne die Datei mit `newline=""` und
`encoding="utf-8"`: Die `csv`-Dokumentation verlangt `newline=""`, damit das Modul die
Zeilenenden selbst sieht.

<PythonPanel code={examples.reader} files={files.sales} />

Die Ausgabe ist `['fruit', 'kilos']`, dann `['apple', '3']`, `['pear', '2']` und `['plum', '4']`.
Sieh dir die `'3'` an: Das ist Text.

## Jeder Wert ist ein String

Eine CSV-Datei kennt keine Zahlen, nur Text, also liefert der Reader Text. Addierst du zwei davon,
hängt Python sie aneinander: `"3" + "2"` ist `'32'`, nicht `5`. Du musst mit `int()` oder
`float()` umwandeln (siehe <DocLink doc="int" />), bevor du rechnest. Die Dict-Variante unten
macht die Umwandlung gut sichtbar.

## csv.DictReader: Zeilen als Dicts

`csv.DictReader(f)` (<DocLink doc="csv.DictReader" />) liest die Kopfzeile selbst und liefert jede
Zeile als **Dict**, dessen Schlüssel die Spaltennamen sind. Du schreibst `row["kilos"]`, statt dir
zu merken, dass die Kilos in Spalte 1 stehen. `list(csv.DictReader(f))` ist eine Liste von Dicts,
die Form aus den verschachtelten Daten. Spätere Bibliotheken lesen ganze Tabellen ebenfalls in
dieser Form.

<PythonPanel code={examples.dicts} files={files.sales} />

Es gibt `[{'fruit': 'apple', 'kilos': '3'}, {'fruit': 'pear', 'kilos': '2'}, {'fruit': 'plum', 'kilos': '4'}]`
aus und dann `apple`. Drücke → oder **Play**, um die Kilos zu addieren.

<StepPlayer spec={specs.total} trace={traces.traces.total} />

Achte auf diese Schritte:

- Die vorgegebene `sales.csv` steht über dem Code. `open(...)` erzeugt das Dateiobjekt `f`, im
  Speicher durch seine Repr dargestellt.
- Jeder Schleifendurchlauf baut ein **neues** Dict für die nächste Zeile: zuerst
  `fruit: 'apple', kilos: '3'`, dann die Birne, dann die Pflaume. Beide Werte sind Strings, mit
  Anführungszeichen gezeichnet.
- `int(row["kilos"])` erzeugt ein **neues Objekt**, die Zahl `3`. Das Dict enthält weiter `'3'`: Das
  Umwandeln verändert die Zeile nicht.
- `total = total + kilos` addiert Zahlen, `total` wird also 0, 3, 5, 9. Die letzte Zeile gibt `9` aus.

## Eine CSV-Datei schreiben

Zum Schreiben öffnest du die Datei mit `"w"`, `newline=""` und `encoding="utf-8"` und erzeugst
einen `csv.writer(f)` (<DocLink doc="csv.writer" />). `writer.writerow(row)` schreibt eine Liste
als eine Zeile, `writer.writerows(rows)` eine Liste von Listen. Der Writer wandelt jeden Wert in
Text um und **setzt Anführungszeichen**, wo ein Wert sie braucht, damit `"Berlin, Germany"` ein
Wert bleibt.

<PythonPanel code={examples.write} />

Es gibt die Datei wieder aus: `name,place`, dann `Ada,"Berlin, Germany"` und `Bo,Paris`. Nur der
Wert mit dem Komma bekam Anführungszeichen.

Oft sind Daten schon eine Liste von Dicts, die Form, die dir `DictReader` liefert. `csv.DictWriter`
(<DocLink doc="csv.DictWriter" />) schreibt diese Form. Du nennst ihm die Spalten und ihre
Reihenfolge mit `fieldnames=[...]`; `writeheader()` schreibt sie als erste Zeile, und
`writerows(rows)` schreibt eine Zeile pro Dict, jeden Wert in die Spalte seines Schlüssels.

<PythonPanel code={examples.dictWrite} />

Die Datei lautet `name,place`, `Ada,Berlin` und `Bo,Paris`. Fehlt einem Dict ein Schlüssel, bleibt
der Wert in dieser Spalte leer.

<Predict code={examples.predict} files={files.people} output={'2 place\n2 Berlin, Germany\n2 Paris\n'}>

Die Datei `people.csv` hat eine Kopfzeile und zwei Zeilen, und ein Ort enthält ein Komma. Für jede
Zeile zeigt `print(len(row), row[1])` die Anzahl der Werte und den zweiten. Was geben die drei
Zeilen aus?

</Predict>

<TryThis>

- Klicke im Step-through auf **Edit code** und ändere `int(row["kilos"])` in `row["kilos"]`. Die
  erste Addition bricht mit
  `TypeError: unsupported operand type(s) for +: 'int' and 'str'` ab.
- Ändere `kilos` in `float(row["kilos"])`. Die Summe wird `9.0`.

</TryThis>

## Häufige Fehler

- **Die Kopfzeile für Daten halten.** Mit `csv.reader` ist die erste Zeile `['fruit', 'kilos']`.
  Sie umzuwandeln bricht mit `ValueError: invalid literal for int() with base 10: 'kilos'` ab. Hole sie mit
  `next(reader)` heraus oder nimm `DictReader` (zum Fehler siehe <DocLink doc="ValueError" />).
- **Mit Strings rechnen.** `"3" + "2"` ist `'32'`. Und `sum(["3", "2"])` bricht mit
  `TypeError: unsupported operand type(s) for +: 'int' and 'str'` ab. Wandle zuerst um.
- **Von Hand zerlegen.** Ein Komma in Anführungszeichen bringt `split(",")` durcheinander. Lass
  `csv` das machen.
- **`newline=""` vergessen.** Die `csv`-Dokumentation verlangt, CSV-Dateien mit `newline=""` zu
  öffnen, zum Lesen und zum Schreiben. Mach es dir zur Gewohnheit.
- **Ein Schlüssel, der keine Spalte ist.** Hat ein Dict einen Schlüssel, der in `fieldnames` fehlt,
  bricht `DictWriter` mit `ValueError: dict contains fields not in fieldnames: 'age'` ab. Nimm die
  Spalte in `fieldnames` auf oder lass den Schlüssel weg.
- **Vergessen, dass `DictReader` die Schlüssel aus der Datei nimmt.** Ein Schlüssel, der kein
  Spaltenname ist, bricht mit einem `KeyError` ab, zum Beispiel `row["Kilos"]` mit großem K.

**Merke:** Eine CSV-Datei ist eine Tabelle als Text. `csv.reader` liefert jede Zeile als Liste von
Strings, `csv.DictReader` als Dict mit der Kopfzeile als Schlüsseln, und `csv.writer` schreibt
Zeilen und setzt Anführungszeichen, wo nötig; `csv.DictWriter` schreibt eine Liste von Dicts unter
eine Kopfzeile. Öffne CSV-Dateien mit `newline=""` und
`encoding="utf-8"`. Jeder Wert ist ein String: Wandle mit `int()` oder `float()` um, bevor du
rechnest.
