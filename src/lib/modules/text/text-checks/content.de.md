<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Wenn ein Programm mit `input()` eine Frage stellt, ist die Antwort, was eben getippt wurde: `4`,
`four`, eine leere Zeile. `int()` auf `four` bricht das Programm mit einem `ValueError` ab. Besser
ist es, den Text zuerst zu **prüfen** und nur dann umzuwandeln, wenn die Umwandlung klappt. Ein
Text weiß, was in ihm steckt, und du fragst ihn mit einer **Methode**: einer Funktion, die zu einem
Wert gehört und mit einem Punkt aufgerufen wird, wie in `answer.isdigit()`. Die `is…`-Methoden
antworten mit `True` oder `False`, passen also direkt in ein `if`.

## Einen Text fragen, was er enthält

Die Methoden, die du am häufigsten brauchst:

- `isdigit()` ist `True`, wenn der Text nur aus Ziffern besteht und nicht leer ist. Siehe
  auch <DocLink doc="str.isdigit" />.
- `isalpha()` ist `True`, wenn er nur aus Buchstaben besteht und nicht leer ist
  (<DocLink doc="str.isalpha" />).
- `isalnum()` erlaubt Buchstaben und Ziffern.
- `isspace()` ist `True`, wenn er nur Leerzeichen, Tabulatoren oder Zeilenumbrüche enthält.
- `isupper()` und `islower()` sind `True`, wenn alle Buchstaben darin groß oder alle klein sind.

Die ganze Familie steht in <DocLink doc="types:str-methods" />. Hier sind sie an kleinen Texten:

<PythonPanel code={examples.checks} />

Die Ausgabe ist `True False`, dann `True False`, dann `True True True`, dann
`True False False False`. Ein Leerzeichen ist weder Buchstabe noch Ziffer, deshalb ist
`"a b".isalnum()` gleich `False`. Die letzte Zeile enthält die Überraschungen: `"-5"` und `"3.5"`
bestehen nicht „nur aus Ziffern“, denn das Minuszeichen und der Punkt sind auch Zeichen, und ein
leerer Text `""` ist `False`: Es gibt nichts, was aus Ziffern besteht.

## Prüfen, bevor du umwandelst

Das ist die Verwendung, der du am häufigsten begegnest: Zahl eintippen, prüfen, dann umwandeln.

<PythonPanel code={examples.validate} />

Tippst du `4`, ist die Ausgabe `Total: 10.0`. Tippst du `-5`, `3.5` oder nur Enter, antwortet der
`else`-Zweig `Digits only, please, not '-5'` (oder `'3.5'`, oder `''`): `repr` zeigt den Text mit
Anführungszeichen, so ist auch eine leere Antwort sichtbar. Diese Prüfung akzeptiert nur ganze
Zahlen ohne Vorzeichen. Dezimalzahlen und negative Zahlen brauchen mehr Arbeit, die dir spätere
Kapitel liefern.

## Texte vergleichen

`==` fragt bei zwei Texten, ob sie gleich sind, Zeichen für Zeichen, und unterscheidet **Groß- und
Kleinschreibung**: `"Tea" == "tea"` ist `False`. Willst du sie ignorieren, wandle beide Seiten
zuerst mit `lower()` in Kleinbuchstaben um (<DocLink doc="str.lower" />).

`<` und `>` vergleichen Texte wie ein Wörterbuch, Zeichen für Zeichen von links, und der erste
Unterschied entscheidet. Was für ein Zeichen „kleiner“ heißt, bestimmt aber sein **Code**, eine
Zahl, die jedes Zeichen hat, und jeder Großbuchstabe hat einen kleineren Code als jeder
Kleinbuchstabe. Deshalb ist `"Zebra" < "apple"` gleich `True`. Dieselbe Regel gilt für Ziffern in
einem Text: `"10" < "9"` vergleicht `"1"` mit `"9"` und hört dort auf, ist also `True`, während
bei Zahlen `10 < 9` gleich `False` ist.

<PythonPanel code={examples.compare} />

Die Ausgabe ist `False`, `True`, `True`, `True`, `False`.

## Zeichen sind Zahlen

Python zeigt dir den Code eines Zeichens. `ord("A")` gibt `65`, und `chr(65)` geht zurück zu
`"A"`; siehe <DocLink doc="ord" /> und <DocLink doc="chr" />. Die Codes stammen aus **Unicode**,
einer Tabelle, die jedem Zeichen in jeder Schrift eine eigene Nummer gibt, seinen **Codepunkt**
(engl. code point): Buchstaben, Ziffern, Akzente, Symbole und Emoji. Die ersten 128 Einträge sind
die Zeichen einer einfachen englischen Tastatur. Die Großbuchstaben stehen in Reihenfolge (`A` ist
65, `B` ist 66, ...), die Kleinbuchstaben ebenfalls (`a` ist 97, `b` ist 98, ...), und die Ziffer
`0` ist 48. Alles andere hat auch eine Nummer. Mehr im <DocLink doc="howto:unicode" />.

<PythonPanel code={examples.codes} />

Die Ausgabe ist `65 97 48`, dann `a B`, dann `233 8364` für `é` und `€`, und zuletzt `b`: der
Buchstabe nach `a`, gefunden, indem man 1 zu seinem Code addiert.

## Buchstaben verschieben

Addierst du etwas zu einem Code, bekommst du einen anderen Buchstaben. Das ist die Idee der
klassischen **Caesar-Verschlüsselung**: Jeder Buchstabe wird durch den ersetzt, der eine feste
Zahl von Stellen weiter steht. Am Ende des Alphabets muss es von vorn weitergehen, wofür `%` da
ist: `ord(letter) - 97` ist die Stelle des Buchstabens im Alphabet (0 bis 25), 3 addieren und
`% 26` nehmen hält sie in diesem Bereich, und 97 addieren macht daraus wieder einen Code. Zeichen,
die keine Buchstaben sind, bleiben, wie sie sind. Die `97` ist der Code von `a`, diese Fassung
funktioniert also nur für Kleinbuchstaben.

<PythonPanel code={examples.shift} />

Die Ausgabe ist `cheud fdw`: `z` ging im Kreis herum zu `c`, und das Leerzeichen blieb.

<Predict code={examples.predict} output={"True\nFalse\nFalse\nTrue\n"}>

Vier Vergleiche von Texten. Welche davon sind `True`? Überlege, welcher Code zuerst kommt.

</Predict>

<TryThis>

- Ändere im letzten Panel die Verschiebung `3` in `13` und führe es aus. Die Ausgabe wird
  `mroen png`.
- Tippe in dem Panel, das `How many cups?` fragt, `forty` statt einer Zahl. Der `else`-Zweig antwortet
  `Digits only, please, not 'forty'`.

</TryThis>

## Häufige Fehler

- **Umwandeln ohne Prüfung.** `int("four")` bricht mit
  `ValueError: invalid literal for int() with base 10: 'four'` ab. Prüfe vorher mit `isdigit()`.
  Das ist ein <DocLink doc="ValueError" />: Der Typ stimmt, der Inhalt nicht.
- **Erwarten, dass `isdigit()` negative Zahlen oder Dezimalzahlen akzeptiert.** `"-5".isdigit()`
  und `"3.5".isdigit()` sind `False`.
- **Den leeren Text vergessen.** `"".isdigit()` ist `False`, aber auch `int("")` würde scheitern,
  die Prüfung schützt dich also auch hier.
- **Vergleichen, ohne auf die Schreibweise zu achten.** `"Yes" == "yes"` ist `False`. Vergleiche
  `answer.lower() == "yes"`.
- **Zahlen als Text sortieren.** Texte werden Zeichen für Zeichen verglichen, also ist
  `"10" < "9"` gleich `True`. Wandle mit `int()` um, bevor du Zahlen vergleichst.
- **Die Klammern vergessen.** `answer.isdigit` ohne `()` ist keine Prüfung, sondern die Methode
  selbst, und ein `if` darauf ist immer wahr.

**Merke:** Die `is…`-Methoden (`isdigit`, `isalpha`, `isalnum`, `isspace`, `isupper`, `islower`)
machen aus einer Frage an einen Text ein `True` oder `False`, prüfe also mit `isdigit()` vor
`int()`. `==` unterscheidet Groß- und Kleinschreibung, und `<` und `>` vergleichen Zeichen für
Zeichen nach Code. Jedes Zeichen hat einen Unicode-Codepunkt: `ord` liefert ihn, `chr` macht
daraus wieder ein Zeichen.
