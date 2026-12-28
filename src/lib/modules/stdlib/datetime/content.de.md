<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import specs from './traces.ts';
	import traces from './traces.generated.json';
</script>

Eine Bibliothek verleiht dir am 28. Dezember ein Buch und will es nach 21 Tagen zurück. Welcher Tag
ist das? Wie viele Tage bleiben, wenn heute der 4. Januar ist? Von Hand musst du dafür wissen, wie
lang jeder Monat ist und dass der Februar manchmal 29 Tage hat. Das Modul `datetime` der
Standardbibliothek rechnet das für dich (siehe <DocLink doc="lib:datetime" />). Was du brauchst,
holst du mit `import`, wie in den vorigen Modulen. Das Modul trägt denselben Namen wie einer seiner
eigenen Typen, achte also auf die Namen. Der Abschnitt über Uhrzeiten unten kommt darauf zurück.

## Ein Datum und seine Teile

`date(2026, 12, 28)` erzeugt einen Wert vom Typ **date**: einen Tag im Kalender, angegeben als
Jahr, Monat und Tag. Er ist kein Text und keine Zahl, sondern ein eigener Wert mit eigenen
**Attributen**: benannten Teilen, die du mit einem Punkt liest, etwa `day.year`. Seine
**Methoden** sind Funktionen, die zum Wert gehören und ebenfalls mit einem Punkt aufgerufen werden,
etwa `day.weekday()`. Der Typ ist in <DocLink doc="datetime.date" /> beschrieben.

- `day.year`, `day.month` und `day.day` geben die Teile als ganze Zahlen.
- `day.weekday()` gibt den Wochentag als Zahl, bei der **Montag 0** ist und Sonntag 6.
  `day.isoweekday()` zählt dagegen ab 1: Montag ist 1, Sonntag 7.
- `print(day)` zeigt ein Datum als `2026-12-28`, das Jahr zuerst. `repr(day)` zeigt, wie man es neu
  baut: `datetime.date(2026, 12, 28)`.

<PythonPanel code={examples.parts} />

Die Ausgabe ist `2026-12-28`, dann `datetime.date(2026, 12, 28)`, dann `2026 12 28`, dann `0 1`:
Der 28. Dezember 2026 ist ein Montag.

## Tage addieren und subtrahieren

Eine Zeitspanne ist ein eigener Typ, ein **timedelta** (der Unterschied zwischen zwei Zeitpunkten).
`timedelta(days=21)` sind 21 Tage. Er ist in <DocLink doc="datetime.timedelta" /> beschrieben. Zwei
Regeln decken das meiste ab:

- ein Datum plus ein timedelta ist ein **Datum**: `borrowed + timedelta(days=21)` ist der Tag,
  an dem das Buch fällig ist.
- ein Datum minus ein Datum ist ein **timedelta**. Sein Attribut `.days` ist die Zahl der Tage
  dazwischen, als ganze Zahl.

Daten vergleichst du mit `<`, `>`, `==` und den anderen Vergleichsoperatoren: Das frühere Datum ist
das kleinere. Drücke → oder **Abspielen**, um eine Ausleihe zu verfolgen.

<StepPlayer spec={specs.loan} trace={traces.traces.loan} />

Achte auf diese Schritte:

- `from datetime import date, timedelta` erzeugt zwei Namen, die auf die beiden **Typen** zeigen,
  `date` und `timedelta`. Sie sind Objekte wie alle anderen und im Speicher gezeichnet.
- `borrowed` und `loan` zeigen auf ein Datum und auf ein timedelta. Keines von beiden ist eine
  Zahl oder ein Text.
- `borrowed + loan` baut ein **neues** Datum, den 18. Januar 2027. `borrowed` zeigt weiter auf den 28. Dezember: Daten lassen sich nicht ändern, eine Addition baut also immer ein neues.
  `print(due)` zeigt `2027-01-18`.
- `due - today` baut ein timedelta von 14 Tagen, und `left.days` ist `14`. Als ganzes timedelta
  zeigt `print(left)` die Ausgabe `14 days, 0:00:00`.
- `today < due` ist `True`: Der 4. Januar liegt vor dem 18. Januar.

## Daten als Text und zurück

Ein Datum wird mit dem Jahr zuerst ausgegeben. Für andere Darstellungen nimmt `strftime`
(**str**ing **f**rom **time**) ein Format mit Codes, die für Teile des Datums stehen: `%d` für den
Tag, `%m` für den Monat und `%Y` für das Jahr mit vier Stellen, `"%d.%m.%Y"` ergibt also
`28.12.2026`. Die Codes stehen in <DocLink doc="datetime.strftime" />. `isoformat()` gibt den
Standardtext mit dem Jahr zuerst, und `date.fromisoformat("2026-12-28")` geht den umgekehrten Weg:
von diesem Text zu einem Datum. Dieselben Codes funktionieren nach einem Doppelpunkt in einem
f-String.

<PythonPanel code={examples.text} />

Die Ausgabe ist `28.12.2026`, `2026-12-28`, `True` (die beiden Daten sind gleich) und
`Due on 28.12.2026`.

## Unmögliche Daten

Python prüft, ob ein Datum existiert. `date(2027, 2, 29)` bricht ab mit
`ValueError: day 29 must be in range 1..28 for month 2 in year 2027`, ein <DocLink doc="ValueError" />: der richtige Typ, aber ein Wert, der keinen Sinn ergibt.
Schaltjahre übernimmt Python für dich:

<PythonPanel code={examples.invalid} />

Die erste Zeile gibt `2028-02-29` aus, denn 2028 ist ein Schaltjahr. Die zweite Zeile bricht mit
dem Fehler oben ab.

## Uhrzeiten und jetzt

Ein Datum hat keine Stunde. Für eine Uhrzeit gibt es den Typ `datetime`, gebaut als
`datetime(2026, 12, 28, 9, 30)` (Jahr, Monat, Tag, Stunde, Minute). Beachte, dass das Modul und
dieser Typ beide `datetime` heißen: `from datetime import datetime` holt den Typ aus dem Modul.

<PythonPanel code={examples.clock} />

Sie gibt `2026-12-28 09:30:00` aus, dann `9 30`, dann `True` (`.date()` schneidet die Uhrzeit ab),
dann `09:30`.

Den aktuellen Moment erfragst du mit `date.today()` oder `datetime.now()`. Das Ergebnis hängt davon
ab, wann du es ausführst, deshalb hat das Panel unten keine feste Ausgabe. Führe es mehrmals aus.

<PythonPanel code={examples.now} />

<Predict code={examples.predict} output={"29\n2028-02-29\nFalse\n"}>

Zwei Daten im Jahr 2028, eines am 1. März und eines am 1. Februar. Was geben die drei Zeilen aus:
Wie viele Tage liegen dazwischen, welches Datum liegt einen Tag vor dem 1. März, und stimmt
`b > a`?

</Predict>

<TryThis>

- Klicke in der Schritt-Ansicht auf **Code bearbeiten** und ändere `timedelta(days=21)` in
  `timedelta(days=14)`. Das Fälligkeitsdatum wird `2027-01-11`, und `left.days` ist `7`.
- Ändere `date(2027, 1, 4)` in `date(2027, 1, 30)`. Das Buch ist überfällig: `left.days` ist `-12`
  (ein negatives timedelta), und die letzte Zeile gibt `False` aus.

</TryThis>

## Typische Fehler

- **Ein Datum aus Text bauen mit `date("2026-12-28")`.** Text ist kein Datum: Diese Zeile bricht ab
  mit `TypeError: 'str' object cannot be interpreted as an integer`. Nimm
  `date.fromisoformat("2026-12-28")` oder Zahlen, `date(2026, 12, 28)`.
- **Eine führende Null schreiben.** Schreibe `date(2026, 5, 8)` und nicht `date(2026, 05, 08)`: Eine
  Zahl mit führender Null ist in Python ein `SyntaxError`.
- **Vergessen, dass Montag 0 ist.** `weekday()` beginnt bei 0, `isoweekday()` bei 1.
- **Die beiden Importe verwechseln.** Nach `import datetime` ist der Name `datetime` das Modul,
  `datetime.now()` bricht also ab mit
  `AttributeError: module 'datetime' has no attribute 'now'`, und `date(2026, 12, 28)` mit
  `NameError: name 'date' is not defined`. Hole die Namen, die du brauchst, mit
  `from datetime import date, datetime` aus dem Modul.
- **Eine Zahl aus einer Subtraktion erwarten.** `due - today` ist ein timedelta. Hänge `.days`
  an, um die ganze Zahl der Tage zu bekommen.

**Merke:** `date(year, month, day)` erzeugt ein Datum mit `.year`, `.month` und `.day`. Ein Datum
plus ein `timedelta` ist ein Datum, ein Datum minus ein Datum ist ein `timedelta`, dessen `.days`
die Tage zählt. Daten lassen sich mit `<` vergleichen und werden mit dem Jahr zuerst ausgegeben, und
`strftime` und `fromisoformat` wandeln in Text und zurück. Unmögliche Daten sind ein `ValueError`.
