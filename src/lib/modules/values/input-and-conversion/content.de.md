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

Bisher stand jeder Wert fest im Code. Nützlicher wird ein Programm, wenn es die Person fragt, die es
ausführt. Das ist **Eingabe**. Die eingebaute Funktion <DocLink doc="input" /> zeigt eine Nachricht
an, den **Prompt**, wartet, bis du eine Zeile tippst und Enter drückst, und gibt zurück, was du
getippt hast.

<PythonPanel code={examples.greet} />

Klick auf **Im Browser ausführen**. Unter der Ausgabe erscheint ein Feld: Das Programm wartet auf
dich. Tipp deinen Namen und drück Enter (oder **Senden**). Das Programm läuft weiter und begrüßt
dich. Was du getippt hast, steht in der Ausgabe hinter dem Prompt, so wie in einem Terminalfenster
auf deinem eigenen Rechner.

## input() liefert immer Text

Die Schritt-Ansicht unten fragt nach einem Namen und einem Alter. Die Antworten sind schon
eingetragen: `Ada` und `36`. Schau genau hin, wie die beiden Werte im Speicher erscheinen.

<StepPlayer spec={specs.age} trace={traces.traces.age} />

`age` enthält `'36'`, mit Anführungszeichen. Anführungszeichen bedeuten Text: `input()` gibt immer
einen String zurück, auch wenn du nur Ziffern tippst. Für Python ist `'36'` zwei Zeichen, eine `3`
und eine `6`, keine Zahl.

Jeder Wert hat einen **Typ**. Er sagt, welche Art Wert es ist und was du damit tun kannst:

- `'36'` ist ein `str` (ein String, Text),
- `36` ist ein `int` (ein Integer, eine ganze Zahl),
- `3.5` ist ein `float` (eine Zahl mit Dezimalpunkt; der Name kommt von „floating point“,
  Gleitkomma).

Um mit der Antwort zu rechnen, **wandelst** du sie in eine Zahl **um**: <DocLink doc="int" /> macht
aus dem Text `'36'` die ganze Zahl `36`. Genau das tut Zeile 3 mit `int(age) + 1`; `next_year` zeigt
danach auf die Zahl `37`, ohne Anführungszeichen.

<Predict code={examples.predict} output={'34\n7\n'}>

`+` verbindet zwei Strings und addiert zwei Zahlen. Was geben die beiden Zeilen aus?

</Predict>

## Zwischen Typen umwandeln

`int()`, <DocLink doc="float" /> und <DocLink doc="str" /> nehmen jeweils einen Wert und geben dir
einen neuen Wert ihres Typs:

<PythonPanel code={examples.convert} />

- `int("42")` und `int(" 42 ")` ergeben beide `42`: Leerzeichen um die Ziffern stören nicht.
- `float("3.5")` ergibt `3.5`, und `float("7")` ergibt `7.0`. Ein Float zeigt immer einen
  Dezimalpunkt.
- `str(42)` macht aus der Zahl wieder den Text `"42"`, damit `+` ihn mit `"!"` verbinden kann:
  `42!`.

Oft wandelst du die Antwort sofort um, indem du den `input()`-Aufruf in den `int()`-Aufruf setzt.
Python arbeitet von innen nach außen: Erst fragt `input()`, dann wandelt `int()` die Antwort um.

<PythonPanel code={examples.year} />

<TryThis>

- Führ es aus und gib `1995` ein. Das Programm gibt `In 2030 you will turn 35` aus.
- Gib `nineteen` ein. `int()` bricht mit
  `ValueError: invalid literal for int() with base 10: 'nineteen'` ab: Dieser Text ist keine ganze
  Zahl.
- Gib `1995.5` ein. Auch das scheitert: `int()` liest nur ganze Zahlen. Ändere `int` in `float` und
  versuch es noch einmal.

</TryThis>

## Typische Fehler

- **Mit dem Text rechnen.** Ohne Umwandlung verlangt `age + 1` von Python, einen String und eine
  Zahl zu verbinden, und es bricht mit `TypeError: can only concatenate str (not "int") to str` ab.
  Führ das Feld unten aus, gib irgendein Alter ein und repariere es dann mit `int(age) + 1`.
- **Ein Dezimalkomma.** Python schreibt Dezimalzahlen mit Punkt. `float("3,5")` bricht mit
  `ValueError: could not convert string to float: '3,5'` ab; `float("3.5")` klappt.
- **Ein Prompt ohne Leerzeichen am Ende.** `input("Your name?")` setzt das Getippte direkt hinter das
  Fragezeichen: `Your name?Ada`. Beende den Prompt mit einem Leerzeichen.

<PythonPanel code={examples.forgot} />

**Merke:** `input(prompt)` zeigt den Prompt an und gibt die getippte Zeile als String zurück, immer.
Wandle sie vor dem Rechnen mit `int()` in eine ganze Zahl oder mit `float()` in eine Dezimalzahl um;
`str()` macht aus einer Zahl wieder Text.
