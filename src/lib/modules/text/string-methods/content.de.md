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

Menschen tippen unsauber. Wer auf „Continue?" antwortet, schreibt `yes`, `Yes`, `YES` oder ` yes`
mit überflüssigen Leerzeichen, und ein Programm, das die Antwort mit `"yes"` vergleicht, sagt bei
dreien von vieren Nein. Bevor du vergleichst, räumst du den Text auf: alles klein schreiben,
Leerzeichen abschneiden. Das kann Python für dich erledigen, mit einer **Methode**: einer Funktion,
die zu einem Wert gehört und mit einem Punkt dahinter aufgerufen wird. `name.upper()` heißt „frag
den String in `name` nach seiner Großbuchstaben-Version". Die Methoden sind beschrieben in <DocLink doc="types:str-methods" />. Eine Methode funktioniert wie `len()` oder `print()`, mit einem
Unterschied: Der Wert, zu dem sie gehört, steht vorn vor dem Punkt, und in den Klammern stehen nur
die zusätzlichen Angaben.

## Groß- und Kleinschreibung ändern, Leerzeichen abschneiden

<PythonPanel code={examples.case} />

Die erste Zeile gibt `ADA LOVELACE ada lovelace` aus. <DocLink doc="str.upper" /> macht jeden
Buchstaben zum Großbuchstaben, <DocLink doc="str.lower" /> macht jeden klein. `title()` gibt jedem
Wort einen großen Anfangsbuchstaben und kleine danach, `Ada Lovelace`. `capitalize()` tut das nur
für den allerersten Buchstaben des ganzen Textes, `Ada lovelace`. Die letzte Zeile gibt
`ada LOVELACE` aus, und das ist der wichtigste Punkt dieses Moduls: **Eine Methode verändert den
String, auf dem sie aufgerufen wird, nie.** Strings lassen sich überhaupt nicht ändern (Fachwort: <DocLink doc="glossary:immutable" />, unveränderlich). Eine Methode baut einen **neuen** String und gibt ihn zurück,
der alte bleibt, wie er war.

Darum bewirkt `name.upper()` allein in einer Zeile nichts Sichtbares: Der neue String wird gebaut
und weggeworfen. Du musst das Ergebnis behalten, entweder mit einem Namen
(`shout = name.upper()`) oder indem du es gleich verwendest (`print(name.upper())`). Soll sich
ändern, was `name` bedeutet, weist du das Ergebnis wieder zu: `name = name.upper()`.

Leerzeichen abschneiden funktioniert genauso. <DocLink doc="str.strip" /> liefert eine Kopie ohne
den Leerraum (Leerzeichen, Tabs und Zeilenumbrüche) am Anfang und am Ende. `lstrip()` schneidet nur
links ab, `rstrip()` nur rechts. Leerraum in der Mitte bleibt. Stehen Zeichen in den Klammern,
schneidet `strip` diese ab statt des Leerraums.

<PythonPanel code={examples.trim} />

Die erste Zeile gibt `'hello' 'hello \n' '  hello'` aus: `strip` hat beide Enden abgeschnitten,
`lstrip` nur das linke, `rstrip` nur das rechte, einschließlich des Zeilenumbruchs `\n`.
`strip("-")` macht aus `--hi--` das Wort `hi`, und <DocLink doc="str.replace" /> tauscht jedes
Vorkommen des ersten Strings gegen den zweiten aus: mit einem leeren zweiten String wird aus
`a-b-c` der Text `abc`.

## Suchen und zählen

Vier weitere Methoden stellen Fragen an einen Text und geben Zahlen oder `True`/`False` zurück:

- `text.find("an")` gibt die **Position** zurück, an der das Stück zum ersten Mal beginnt (ab `0`
  gezählt), oder `-1`, wenn es nicht vorkommt. Siehe <DocLink doc="str.find" />.
- `text.index("an")` tut dasselbe, bricht aber mit einem Fehler ab, wenn das Stück fehlt.
- `text.count("an")` zählt, wie oft es vorkommt, ohne Überlappungen (<DocLink doc="str.count" />).
- `text.startswith("ban")` und `text.endswith("bread")` geben `True` oder `False` zurück
  (<DocLink doc="str.startswith" />).

<PythonPanel code={examples.search} />

Die Ausgabe ist `1 -1`, dann `2 4`, dann `True True`, dann `7`. `"an"` beginnt zum ersten Mal an
Position `1` von `banana bread`, und `"x"` kommt nicht vor, also gibt `find` `-1` zurück. `"an"`
kommt zweimal vor und `"a"` viermal.

## Eine Antwort aufräumen

Das ist die Aufräumarbeit vom Anfang. Das Panel liest eine E-Mail-Adresse so ein, wie jemand sie
tippen könnte, mit Leerzeichen und Großbuchstaben, räumt sie auf, prüft das Ende und tauscht ein
Wort aus:

<PythonPanel code={examples.email} />

Tippe `  Ada@Example.COM  ` (mit den Leerzeichen), wenn gefragt wird. Das Programm gibt
`'ada@example.com'` aus (`repr` zeigt die Anführungszeichen, so siehst du, dass kein Leerzeichen
übrig ist), dann `True`, dann `ada@demo.com`. In `email.strip().lower()` sind zwei Methoden
**verkettet**: `strip()` liefert einen neuen String, und `.lower()` wird auf diesem aufgerufen.
Eine Kette liest du von links nach rechts. Und `email = email.strip().lower()` weist das Ergebnis
wieder demselben Namen zu, so „änderst" du in der Praxis einen String.

## Die Schritt-Ansicht

Drücke → oder **Abspielen**. Die getippte Antwort ist `'  Yes '` (zwei Leerzeichen davor, eines
danach). Achte darauf, welche Namen auf welche Strings zeigen.

<StepPlayer spec={specs.clean} trace={traces.traces.clean} />

- Nach `raw = input("Continue? ")` gibt es einen String, `'  Yes '`.
- `shout = raw.upper()` baut einen **zweiten** String, `'  YES '`. `raw` zeigt weiter auf den alten,
  `'  Yes '`.
- `raw.lower()` allein in einer Zeile baut einen dritten String, `'  yes '`, auf den nichts zeigt.
  Vor dem nächsten Schritt ist er wieder weg, und `print(repr(raw))` zeigt, dass `raw` immer noch
  `'  Yes '` ist.
- `raw.strip().lower()` baut zwei neue Strings, `'Yes'` und dann `'yes'`. Nur der letzte bekommt den
  Namen `clean`. Der mittlere hat keinen Namen und verschwindet.

<Predict code={examples.predict} output={"4\nMiSSiSSippi\n8 -1\n"}>

Drei Zeilen arbeiten mit `word`. Was gibt jedes `print` aus? Achte auf Großbuchstaben: Spielen sie
bei `find` eine Rolle?

</Predict>

<TryThis>

- Klicke in der Schritt-Ansicht auf **Code bearbeiten** und ändere `raw.lower()` in
  `raw = raw.lower()`. Geh die Schritte noch einmal durch: `raw` zeigt jetzt auf einen neuen
  String, `'  yes '`, und das erste Print gibt `'  yes '` aus.
- Füge im ersten Panel `name.upper()` als letzte Zeile für sich allein hinzu. Die Ausgabe ändert
  sich nicht: Der neue String wird gebaut und weggeworfen.

</TryThis>

## Typische Fehler

- **Eine Methode aufrufen und das Ergebnis nicht behalten.** `name.upper()` allein in einer Zeile
  ändert nichts. Schreibe `name = name.upper()` oder `print(name.upper())`.
- **Die Klammern vergessen.** `name.upper` ohne `()` ist kein Fehler, erledigt aber auch nichts:
  `print(name.upper)` gibt eine Zeile aus, die `built-in method upper` enthält: die Methode selbst,
  nicht ihr Ergebnis.
- **Das Ergebnis von `find` als Wahrheitswert benutzen.** `find` gibt `-1` für „nicht gefunden" und
  `0` für „ganz am Anfang gefunden", und `-1` zählt in einem `if` als wahr. Vergleiche:
  `if text.find("x") != -1:`.
- **`index` für ein Stück benutzen, das fehlen kann.** `"abc".index("z")` bricht mit
  `ValueError: substring not found` ab, einem <DocLink doc="ValueError" />. Nimm `find`, wenn „nicht
  vorhanden" eine Antwort ist, die du behandeln willst.
- **Großbuchstaben zählen.** `"Yes" == "yes"` ist `False`, und `"Hello".find("h")` ist `-1`. Gleiche
  die Schreibweise mit `lower()` an, bevor du vergleichst.

**Merke:** Eine Methode ist eine Funktion, die mit einem Punkt auf einem Wert aufgerufen wird,
`text.upper()`. String-Methoden verändern den String nie: Sie geben einen neuen zurück, den du mit
`text = text.strip()` behältst oder sofort verwendest. `strip`, `lower` und `replace` räumen Text
auf, `find`, `count`, `startswith` und `endswith` fragen etwas über ihn ab, und `find` gibt `-1`
zurück, wo `index` mit einem `ValueError` abbricht. Methoden lassen sich von links nach rechts
verketten: `answer.strip().lower()`.
