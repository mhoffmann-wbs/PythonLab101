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

Echte Regeln brauchen oft mehr als eine Frage: Du darfst hinein, wenn du mindestens 18 bist **und** einen
Ausweis hast. Dafür gibt es zwei Wege. Du kannst die Fragen nacheinander stellen, ein `if` in einem
`if`: das ist **Verschachteln**. Oder du verbindest die Fragen mit `and` zu einer Bedingung.

## Verschachteln: ein if in einem if

Ein Block darf beliebige Anweisungen enthalten, auch ein weiteres `if`. Das innere `if` ist eine Ebene
weiter eingerückt und wird nur erreicht, wenn die äußere Bedingung `True` ist.

<PythonPanel code={examples.nested} />

In der Schritt-Ansicht ist die Person `20`, hat aber keinen Ausweis. Beobachte die ▶-Marke: Die äußere
Prüfung in Zeile 3 ist `True`, also geht es in den Block, wo Zeile 4 nach dem Ausweis fragt. Das ist
`False`, also springt die ▶-Marke zum Block des inneren `else`, Zeile 7. Das äußere `else` (Zeile 8)
gehört zum äußeren `if`, sein Block (Zeile 9) wird also übersprungen.

<StepPlayer spec={specs.nested} trace={traces.traces.nested} />

Verschachteln lohnt sich, wenn jede Frage ihre eigene Antwort braucht: Hier sind `Show your ID` und
`Too young` verschiedene Meldungen. Die Einrückung zeigt, welches `else` zu welchem `if` gehört.

## Verbinden mit and, or, not

Drei **logische Operatoren** arbeiten mit booleschen Werten. Die Referenz beschreibt sie
unter <DocLink doc="reference:boolean" />:

- `a and b` ist nur `True`, wenn beide `True` sind.
- `a or b` ist `True`, wenn mindestens einer `True` ist.
- `not a` macht aus `True` ein `False` und umgekehrt.

Brauchst du nur eine Meldung für „nicht erlaubt“, verbinde die Fragen:

<PythonPanel code={examples.combined} />

`age >= 18 and has_id` ist derselbe Test wie die beiden verschachtelten `if`s, in einer Zeile. Beide
Teile müssen `True` sein; hier ist `has_id` `False`, also lautet die Ausgabe `Not today`.

## Welcher Operator zuerst

Python rechnet zuerst `not`, dann `and`, dann `or`, wie Punkt vor Strich. Klammern ändern die
Reihenfolge. Probier jede Zeile des Felds und vergleiche sie mit der Regel.

<PythonPanel code={examples.logic} />

- `True or False and False` ist `True`: `and` kommt zuerst, `False and False` ist `False`, dann ist
  `True or False` gleich `True`.
- `(True or False) and False` ist `False`: Die Klammern lassen `or` zuerst laufen.
- `not True and False` ist `False` (`not` zuerst), aber `not (True and False)` ist `True`.

Bist du unsicher, setz Klammern: Sie kosten nichts und sagen dem Leser, was du meinst.

<Predict code={examples.predict} output={'True\nFalse\nFalse\n'}>

Wende die Reihenfolge an: `not`, dann `and`, dann `or`. Was geben die drei Zeilen aus?

</Predict>

## Wahrheitswert und Kurzschluss

Eine Bedingung muss kein Vergleich sein. Python kann jeden Wert als wahr oder falsch behandeln, seine
**Truthiness** (Wahrheitswert): `0`, `0.0`, der leere String `""` und `None` zählen als `False`, fast
alles andere als `True`. Die eingebaute Funktion <DocLink doc="bool" /> zeigt, wie ein Wert beurteilt
wird:

<PythonPanel code={examples.truthy} />

Die Ausgabe ist `False True False True`, dann `guest`. `or` und `and` geben nicht immer `True` oder
`False` zurück: `name or "guest"` liefert den ersten Wert, der als wahr zählt, also fällt ein leerer
Name auf `guest` zurück.

Python hört außerdem auf, sobald das Ergebnis feststeht. Bei `a and b` mit falschem `a` wird `b` nie
angesehen; das nennt man **Kurzschluss** (short-circuiting). Deshalb ist das hier sicher:

<PythonPanel code={examples.shortCircuit} />

Die erste Zeile gibt `False` aus und teilt nie. Die zweite Zeile rechnet `10 / 0` und bricht mit
`ZeroDivisionError: division by zero` ab.

<TryThis>

- Setz im verschachtelten Beispiel `has_id = True`. Welche Meldung erscheint, und welche Zeilen besucht
  die ▶-Marke?
- Setz stattdessen `age = 15`. Spielt die Antwort auf die Ausweisfrage jetzt eine Rolle?

</TryThis>

## Typische Fehler

- **Nur die Hälfte der Bedingung wiederholen.** `x == 1 or 2` heißt nicht „x ist 1 oder 2“. Python
  liest es als `(x == 1) or 2`, und `2` zählt immer als wahr. Schreib `x == 1 or x == 2`.
- **`and`, wo du `or` meinst.** „Kein Wochenendtag“ ist `day != "Sat" and day != "Sun"`. Mit `or`
  besteht jeder Tag, weil er von mindestens einem der beiden abweicht.
- **Zu tief verschachteln.** Drei Ebenen `if` sind schwer zu lesen. Verbinde Fragen mit `and` oder
  nimm `elif`.

**Merke:** Verschachtle ein `if` in einem `if`, um Schritt für Schritt zu prüfen; verbinde Bedingungen
mit `and`, `or` und `not`, um in einer Zeile zu prüfen. `not` bindet zuerst, dann `and`, dann `or`:
Setz bei Unsicherheit Klammern. `0` und `""` zählen als `False`, und `and`/`or` hören auf, sobald das
Ergebnis feststeht.
