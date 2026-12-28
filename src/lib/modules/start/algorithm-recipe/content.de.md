<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Bevor du ein Programm schreibst, musst du wissen, wie du das Problem selbst lösen würdest. Der Weg zur
Lösung, als Schritte aufgeschrieben, ist ein **Algorithmus**. Ein Kochrezept ist einer. Ein guter
Algorithmus hat drei Eigenschaften:

- **Endlich**: Er hört nach einer begrenzten Zahl von Schritten auf.
- **Eindeutig**: Jeder Schritt hat genau eine Bedeutung. „Etwas Salz dazugeben“ ist uneindeutig,
  „einen Teelöffel Salz dazugeben“ nicht.
- **Geordnet**: Die Schritte laufen in fester Reihenfolge, und jeder darf die Ergebnisse früherer
  Schritte nutzen.

Ein Programm ist ein Algorithmus, aufgeschrieben in einer Programmiersprache. Wenn du den Algorithmus
zuerst in Worten festhältst, vermischst du zwei Aufgaben nicht: herauszufinden, _was_ zu tun ist, und
herauszufinden, wie du es in Python sagst.

## Das Problem in Schritte zerlegen

Nehmen wir ein Problem: Vier Freunde essen zusammen, das Essen kostet 48 Euro, die Getränke 22, und
sie wollen 10 Prozent Trinkgeld aufschlagen und die Summe gleichmäßig teilen. „Die Rechnung
ausrechnen“ ist zu groß für eine einzige Anweisung. **Zerlegung** heißt, ein großes Problem in kleine
Schritte zu schneiden, bis jeder Schritt einfach ist:

1. Essen und Getränke addieren. Das ist die Zwischensumme.
2. Das Trinkgeld ausrechnen: ein Zehntel der Zwischensumme.
3. Das Trinkgeld zur Zwischensumme addieren. Das ist die Gesamtsumme.
4. Die Gesamtsumme durch die Zahl der Personen teilen.

Jeder Schritt nutzt das Ergebnis eines früheren, die Reihenfolge ist also wichtig. Jetzt schreibst du
dieselben Schritte als Python. Die Schritte in Worten bleiben als Kommentare im Programm stehen, sodass
bei jeder Codezeile ihr Grund steht.

Damit das Programm die Ergebnisse der Schritte behält, nutzt es **Variablen**: `food = 48` lässt den
Namen `food` für den Wert `48` stehen, und spätere Zeilen können den Namen benutzen. Wie das im
Speicher funktioniert, erklärt das Kapitel über Werte; hier ist eine Variable einfach ein Etikett für
eine Zahl. Python schreibt `+`, `-`, `*` für die üblichen Rechenarten und `/` für die Division (<DocLink doc="tutorial:numbers" />).

<PythonPanel code={examples.bill} />

Die Ausgabe ist `Tip: 7.0`, `Total: 77.0` und `Each person pays 19.25`. Das Trinkgeld ist `7.0` und
nicht `7`: Eine Division mit `/` ergibt immer eine Dezimalzahl, auch wenn das Ergebnis glatt aufgeht.

<Predict code={examples.predict} output={'1.5 hours\n'}>

Der Schritt „Minuten durch 60 teilen“ ergibt die Stunden. Was gibt das aus?

</Predict>

<TryThis>

- Ändere `people = 4` in `people = 5` und führe es erneut aus. Jede Person zahlt jetzt `15.4`.
- Ändere das Trinkgeld auf ein Fünftel der Zwischensumme. Welcher Schritt des Algorithmus ändert sich?
- Verschieb die Zeile `tip = subtotal / 10` unter die Zeile `total = subtotal + tip` und führe es aus.
  Python meldet `NameError: name 'tip' is not defined`: Ein Schritt kann nur nutzen, was ein früherer
  Schritt erzeugt hat. Der Hinweis `Did you mean: 'zip'?` dahinter ist nur eine Vermutung von Python;
  ignorier ihn, wenn er keinen Sinn ergibt.

</TryThis>

## Häufige Fehler

- **Ein Schritt, der nicht genau ist.** „Teile die Rechnung gerecht“ lässt sich nicht ausführen. Frag
  dich bei jedem Schritt: Könnten zwei Leute ihn unterschiedlich lesen? Wenn ja, zerlege ihn weiter.
- **Schritte in der falschen Reihenfolge.** Die Gesamtsumme braucht das Trinkgeld, also kommt das
  Trinkgeld zuerst. Spiel deine Schritte vor dem Programmieren mit echten Zahlen auf Papier durch.
- **Die Schritte in Worten weglassen.** Wenn der Code ein falsches Ergebnis liefert, zeigen die
  Kommentare, ob der Algorithmus oder seine Übersetzung nach Python schuld ist.

**Merke:** Ein Algorithmus ist eine endliche, eindeutige, geordnete Liste von Schritten. Zerlege das
Problem in kleine Schritte, schreib sie in Worten auf und mach dann aus jedem eine Zeile Python.
