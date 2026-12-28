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

Ein Lieferprotokoll enthält `milk at 08:15`, `eggs at 10:40`, und manche Zeilen sagen gar nichts
über eine Uhrzeit. Du willst jede Uhrzeit haben. Stringmethoden wie `find`, `in` und `startswith`
reichen, wenn du den genauen Text kennst, den du suchst. Für "ein paar Ziffern, ein Doppelpunkt,
ein paar Ziffern" reichen sie nicht, denn die Ziffern kennst du vorher nicht. Dafür beschreibst
du die **Form** des Textes mit einem **regulären Ausdruck** (auch **Muster** genannt): einer
kleinen eigenen Sprache, geschrieben als String, in der wenige Symbole für Arten von Zeichen
stehen. Das Standardbibliotheksmodul `re` wendet ein Muster auf einen Text an (siehe <DocLink doc="lib:re" /> und die ausführlichere <DocLink doc="howto:regex" />).

## Muster sind Raw-Strings

Muster sind voller Backslashes, etwa `\d` für "eine Ziffer". In einem normalen String beginnt ein
Backslash eine Escape-Sequenz wie `\n`, Python würde ihn also zu deuten versuchen. Setzt du ein `r`
vor die Anführungszeichen, entsteht ein **Raw-String**: Jeder Backslash bleibt genau so, wie du ihn
getippt hast (siehe <DocLink doc="reference:string-literals" />). Schreibe jedes Muster als `r"…"`.

<PythonPanel code={examples.raw} />

Die Ausgabe ist `1` und dann `2`: `"\n"` ist ein Zeichen (ein Zeilenumbruch), `r"\n"` sind zwei
(ein Backslash und ein `n`).

## Die Bausteine

Ein Buchstabe oder eine Ziffer im Muster steht für sich selbst. Diese Bausteine stehen für mehr
(<DocLink doc="re.syntax" /> listet alle auf):

- `\d` eine Ziffer, `\w` ein Buchstabe, eine Ziffer oder ein Unterstrich, `\s` Leerraum (Leerzeichen,
  Tabulator, Zeilenumbruch), `.` ein beliebiges Zeichen außer einem Zeilenumbruch.
- `+` ein oder mehr vom Baustein davor, `*` null oder mehr, `?` optional (null oder eins).
- `{5}` genau fünf, `{2,3}` zwei oder drei vom Baustein davor.
- `[aeiou]` ein Zeichen aus einer Liste, `[a-z]` eines aus einem Bereich, `[^,]` eines, das **nicht**
  in der Liste steht.
- `^` der Anfang des Textes, `$` sein Ende.
- `( )` eine **Gruppe**: Sie ändert nicht, was passt, aber du kannst diesen Teil herausholen.

<PythonPanel code={examples.pieces} />

Die Ausgabe ist `cat`, dann `['hi_you', '42']`, dann `['color', 'colour']` (das `u` ist optional),
dann `ueue`, dann `12`, dann `12` und zuletzt `None`: `^\d+$` verlangt, dass der ganze Text aus
Ziffern besteht, und `12 apples` tut das nicht.

## Einen Treffer finden

`re.search(muster, text)` sucht im Text die erste Stelle, an der das Muster passt
(<DocLink doc="re.search" />). Es gibt ein **Match-Objekt** zurück, das weiß, was und wo, oder
`None`, wenn nichts passt. `match.group()` ist der gefundene Text.

<PythonPanel code={examples.search} />

Die Ausgabe ist `<re.Match object; span=(6, 8), match='66'>`, dann `66`, dann `None`. `span` sagt,
wo der Treffer im Text liegt (Anfang eingeschlossen, Ende ausgeschlossen).

Weil das Ergebnis `None` sein kann, frage immer zuerst mit `if match:`. Ein Match-Objekt zählt als
wahr, `None` als falsch. Klammern im Muster bilden Gruppen, und `match.group(1)` ist der Text der
ersten Gruppe (<DocLink doc="re.Match.group" />):

<PythonPanel code={examples.groups} />

Es gibt `09:30`, `09` und `30` aus: Gruppe 0 (oder keine Zahl) ist der ganze Treffer, Gruppe 1 und
2 sind die beiden Teile in Klammern.

## Ein Protokoll durchgehen

Die Schleife unten liest drei Protokollzeilen. Das Muster `at (\d+:\d+)` verlangt das Wort `at`,
dann eine Gruppe aus Ziffern, Doppelpunkt und Ziffern. Drücke → oder **Play**.

<StepPlayer spec={specs.log} trace={traces.traces.log} />

Achte auf diese Schritte:

- `re` ist ein Modul, ein Name, der auf ein Objekt zeigt, wie bei den anderen Importen.
- Bei `milk at 08:15` zeigt `match` auf ein Match-Objekt. Die Speicheransicht zeigt seinen Text, `at 08:15`,
  den ganzen Treffer samt dem Wort `at` (lange Texte werden gekürzt). Das `if` ist wahr, und `match.group(1)` ist `08:15`, das `append` an
  `times` hängt.
- Bei `no delivery` ist `match` gleich `None`. Das `if` ist falsch, und die Schleife geht weiter,
  ohne `.group()` aufzurufen.
- Die letzte Zeile fügt `10:40` hinzu. Das Programm gibt `['08:15', '10:40']` aus.

## Alle Treffer und Ersetzen

`re.findall(muster, text)` gibt **alle** Treffer als Liste von Strings zurück
(<DocLink doc="re.findall" />). Hat das Muster eine Gruppe, enthält die Liste den Text dieser
Gruppe. Bei mehreren Gruppen ist jeder Eintrag ein Tupel der Gruppen.

<PythonPanel code={examples.findall} />

Die Ausgabe ist `['3', '12', '1']`, dann `['09', '14']`, dann `[('09', '30'), ('14', '45')]`.

`re.sub(muster, ersatz, text)` ersetzt **jeden** Treffer (<DocLink doc="re.sub" />):

<PythonPanel code={examples.sub} />

Es gibt `call ###-####` und dann `too many spaces` aus.

## Eine ganze Eingabe prüfen

`re.search` ist mit einem Treffer irgendwo zufrieden. Um zu prüfen, dass der **ganze** Text eine
Form hat, nimm `re.fullmatch` (<DocLink doc="re.fullmatch" />). Es gibt ein Match-Objekt oder
`None` zurück.

<PythonPanel code={examples.fullmatch} />

Die Ausgabe ist der Treffer für `12345`, dann `None` (sechs Ziffern sind zu viele), dann wieder ein
Treffer für `search`, das irgendwo fünf Ziffern findet, dann `True` für die Uhrzeit und `True` für
das e-mail-ähnliche Wort.

<Predict code={examples.predict} output={"['3', '12', '1']\n"}>

Was gibt `findall` für `"3 apples, 12 pears and 1 melon"` zurück? Denke an den Typ jedes Eintrags.

</Predict>

<TryThis>

- Klicke im Step-through auf **Edit code** und ändere `"no delivery"` in `"no delivery at 9"`. Das
  Muster braucht einen Doppelpunkt, die Zeile hat also weiterhin keinen Treffer.
- Ändere das Muster in `r"at (\d+)"`. Jetzt passt auch `9`, und das Programm gibt `['08', '9', '10']` aus: Alle drei Einträge sind Strings aus Ziffern.

</TryThis>

## Häufige Fehler

- **Das `r` vergessen.** `"\d"` funktioniert heute zufällig, aber Python warnt vor der ungültigen
  Escape-Sequenz, und `"\b"` bedeutet stillschweigend etwas anderes. Schreibe immer `r"\d"`.
- **`.group()` auf `None` aufrufen.** `re.search(r"xyz", text).group()` bricht mit
  `AttributeError: 'NoneType' object has no attribute 'group'` ab (siehe <DocLink doc="AttributeError" />). Prüfe vorher mit `if match:`.
- **Zahlen von `findall` erwarten.** Die Einträge sind Strings, `'12'`, nicht `12`. Wandle sie mit
  `int(...)` um, bevor du rechnest.
- **`.*` zu viel greifen lassen.** `.*` nimmt so viel wie möglich. Auf `"red","green","blue"`
  passt das Muster `".*"` auf die ganze Zeile, weil es bis zum letzten Anführungszeichen läuft.
  Nimm eine engere Klasse, `"[^"]*"`, oder das genügsame `.*?`, und du bekommst `"red"`.

<PythonPanel code={examples.greedy} />

- **`re.match` benutzen.** `re.match` passt nur ganz am **Anfang** des Textes, also ist
  `re.match(r"\d+", "apples 12")` gleich `None`. Nimm `re.search`, oder `re.fullmatch`, um den
  ganzen Text zu prüfen.

**Merke:** Ein Muster, geschrieben als Raw-String `r"…"`, beschreibt die Form von Text mit
Bausteinen wie `\d`, `+`, `[a-z]` und `( )`. `re.search` findet den ersten Treffer (ein
Match-Objekt oder `None`, prüfe also mit `if match:`), `re.findall` gibt alle Treffer als Strings
zurück, `re.sub` ersetzt sie und `re.fullmatch` prüft eine ganze Eingabe.
