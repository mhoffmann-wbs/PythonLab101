<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
</script>

Ein Café hat an fünf Tagen aufgeschrieben, wie viele Tassen es verkauft hat, und die Chefin möchte den
Durchschnitt, die vollen Tage und die Summe pro Getränk. Mit Listen und Dictionaries geht das alles,
aber jede Frage braucht ihre eigene Schleife. **pandas** (sprich "Pändas") hält die Daten als
**Tabelle**, wie in einer Tabellenkalkulation, und beantwortet jede dieser Fragen in einer Zeile. Mit
diesem Paket beginnt in Python die meiste Arbeit mit Daten.

pandas gehört nicht zur Standardbibliothek. Es ist ein **Paket von Dritten**: Andere Leute schreiben es,
und du installierst es mit `python -m pip install pandas` in einem Terminal von PyPI. Es baut auf numpy
auf, deshalb kehren die Ideen der letzten Seite hier wieder. Die Python-Felder auf dieser Seite haben es
schon: Wenn du zum ersten Mal Code ausführst, der es importiert, lädt die Seite es herunter, und das
dauert ein paar Sekunden. Seine eigene Dokumentation findest du auf pandas.pydata.org.

## Eine Tabelle aus einem Dictionary

Das zentrale Objekt von pandas ist der **DataFrame**: eine Tabelle aus Zeilen und Spalten. Am einfachsten
erzeugst du ihn aus einem <DocLink doc="dict" />, dessen Schlüssel die Spaltennamen sind und dessen Werte
Listen mit einem Wert pro Zeile:

<PythonPanel code={examples.table} />

- `import pandas as pd` importiert das Paket unter dem kurzen Namen `pd`, den alle verwenden.
- Jeder Schlüssel des Dictionaries wurde eine **Spalte** (`day`, `drink`, `cups`), mit ihrem Namen oben.
- Die Zahlen `0` bis `4` links sind der **Index**: eine Beschriftung für jede Zeile. pandas fügt ihn
  selbst hinzu und zählt ab 0, wie bei einer Liste.
- `print` zeichnet die Tabelle mit ausgerichteten Spalten, du liest sie wie eine kleine Kalkulationstabelle.

## Eine Spalte und ihr Mittelwert

Eckige Klammern mit einem Spaltennamen wählen eine Spalte. Eine Spalte ist keine Tabelle mehr, sondern
eine **Series**: eine einzelne Spalte von Werten zusammen mit ihrem Index:

<PythonPanel code={examples.column} />

Die ersten fünf Zeilen sind die Series: links der Index, rechts die Werte, darunter der Name der Spalte
und ihr Typ (`dtype: int64` heißt ganze Zahlen). `.mean()` addiert die Werte und teilt durch ihre Anzahl:
`10.8` Tassen pro Tag. Series haben weitere solche Zusammenfassungen, etwa `.sum()`, `.max()` und `.min()`.

## Zeilen filtern

Die Maske kennst du von numpy: Ein Vergleich liefert pro Wert ein `True` oder `False`, und die Maske in
eckigen Klammern behält die `True`-Werte. Bei einer Tabelle geht das genauso, und es bleiben ganze Zeilen
übrig:

<PythonPanel code={examples.filter} />

`sales["cups"] > 10` ist eine Series aus Wahrheitswerten, eine pro Zeile. `sales[...]` darum herum behält
die Zeilen, in denen sie `True` ist: Montag, Mittwoch und Freitag. Ihre Index-Beschriftungen bleiben `0`,
`2` und `4`, denn die Beschriftungen gehören zu den Zeilen.

## Summen pro Gruppe

`groupby` teilt die Zeilen nach den Werten einer Spalte auf und lässt dich jeden Teil zusammenfassen:

<PythonPanel code={examples.group} />

`sales.groupby("drink")["cups"].sum()` liest sich von links nach rechts: Zeilen nach `drink` gruppieren,
von jeder Gruppe die Spalte `cups` nehmen und addieren. Das Ergebnis ist eine Series mit einem Eintrag
pro Getränk: `36` Tassen Kaffee und `18` Tee.

## Eine CSV-Datei einlesen

Daten stehen meistens zuerst in einer Datei. `pd.read_csv` liest eine CSV-Datei, das Format aus dem
Modul <DocLink doc="lib:csv" />, direkt in einen DataFrame, und die erste Zeile wird zu den Spaltennamen.
Neben dem Code liegt in diesem Feld eine Datei `rentals.csv` mit fünf Tagen Fahrradverleih:

<PythonPanel code={examples.readCsv} files={files.rentals} />

`rentals.shape` ist die Größe der Tabelle als Paar aus Zeilen und Spalten: `(5, 3)`. `.sum()` der Spalte
`bikes` ist `52`. Es gab keine Schleife und kein `csv.reader`: pandas hat die Spaltennamen selbst
gefunden und die Zahlen zu Zahlen gemacht.

<Predict code={examples.predict} files={files.rentals} output={"3\n['Mon', 'Wed', 'Fri']\n"}>

Die Maske behält die Verleihe mit mehr als 10 Fahrrädern. Wie viele Zeilen bleiben übrig, und welche
Tage sind es? `.tolist()` macht aus einer Series eine Liste.

</Predict>

<TryThis>

- Ändere im Filter-Feld `sales["cups"] > 10` zu `sales["drink"] == "tea"`. Die Maske wählt jetzt die
  Tee-Tage, Dienstag und Freitag, und die Tabelle behält diese zwei Zeilen.
- Ersetze im Gruppen-Feld `.sum()` durch `.mean()`. Der Durchschnitt ist `12.0` Tassen Kaffee und `9.0`
  Tee.
- Gib `sales["cups"].max()` und `sales["cups"].min()` aus: `15` und `7`.

</TryThis>

## Häufige Fehler

- **`and` oder `or` zwischen zwei Bedingungen.** Wie bei numpy-Arrays bricht
  `sales[sales["cups"] > 10 and sales["cups"] < 14]` mit `ValueError: The truth value of a Series is ambiguous.` ab. Nimm `&` und `|`
  mit Klammern um jeden Vergleich: `sales[(sales["cups"] > 10) & (sales["cups"] < 14)]` behält Montag und
  Freitag.
- **Ein Spaltenname, der nicht passt.** Die Namen sind Strings, und Großbuchstaben zählen: `sales["Cups"]`
  bricht mit `KeyError: 'Cups'` ab.
- **Erwarten, dass der Filter die Tabelle ändert.** `sales[sales["cups"] > 10]` macht eine neue Tabelle
  und lässt `sales` wie es war. Um das Ergebnis zu behalten, gib ihm einen Namen: `busy = sales[...]`.
- **Eine Datei, die nicht da ist.** `pd.read_csv("nothing.csv")` bricht mit einem `FileNotFoundError` ab.
  Die Datei muss in dem Ordner liegen, in dem das Programm läuft.
- **Tabelle und Spalte verwechseln.** `sales` ist ein `DataFrame`, `sales["cups"]` eine `Series`. Aus einer
  Series kannst du keine Spalten wählen: `sales["cups"]["day"]` liefert dir nicht die Tage.

**Merke:** pandas hält Daten in einem DataFrame: Spalten mit Namen, Zeilen mit einem Index. `df["x"]` wählt
eine Spalte (eine Series), `.mean()` und `.sum()` fassen sie zusammen, eine Maske wie `df[df["x"] > n]`
behält Zeilen, `df.groupby("a")["b"].sum()` addiert pro Gruppe, und `pd.read_csv("datei.csv")` liest eine
Datei in eine Tabelle. Nimm `&` und `|` zwischen Bedingungen.
