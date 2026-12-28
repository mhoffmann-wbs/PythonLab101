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

Bisher waren alle Werkzeuge von Anfang an da: `print`, `len`, `round`. Python hat viel mehr
Werkzeuge, lädt sie aber nicht in jedes Programm. Sie sind auf Dateien verteilt. Ein **Modul** ist
eine Datei mit Python-Code, in der Namen stehen: Funktionen, Werte und mehr. Python bringt eine große
Sammlung fertiger Module mit, die **Standardbibliothek** (englisch _standard library_). Sie hat ein
Modul für Mathematik, eines für Datumsangaben, eines für Zufallszahlen und viele weitere. Du
stöberst darin im <DocLink doc="lib:index" />, und das Tutorial führt sie in <DocLink doc="tutorial:stdlib" /> ein.

Um ein Modul zu benutzen, **importierst** du es. Die Anweisung beschreibt <DocLink doc="tutorial:modules" />.

## `import math` und der Punkt

Das Modul `math` enthält Werkzeuge für Mathematik: einen Wert `pi` und Funktionen wie <DocLink doc="math.sqrt" /> für die Quadratwurzel.

<PythonPanel code={examples.circle} />

`import math` gibt dir **einen** neuen Namen, `math`, und dieser Name zeigt auf das Modul. Die Namen
im Modul gehören nicht dir: Sie leben im eigenen **Namensraum** (englisch _namespace_) des Moduls,
einer Sammlung von Namen, die zu einem Ort gehört (siehe <DocLink doc="glossary:namespace" />). Einen
Namen darin erreichst du mit einem Punkt: `math.pi` heißt „der Name `pi` in `math`“. Die Ausgabe ist
`28.27`, `7.0` und `module`: Das Modul ist selbst ein Wert, und sein Typ heißt `module`.

Weil die Namen im Modul bleiben, stoßen sie nicht mit deinen zusammen. Du kannst eine eigene
Variable `pi` haben und trotzdem `math.pi` benutzen.

## Drei Arten zu importieren

<PythonPanel code={examples.names} />

- `import math` bindet den Namen `math`. Du schreibst `math.floor(2.7)` und bekommst `2`.
- `from math import sqrt` bindet den Namen `sqrt` **direkt** an die Funktion im Modul. Du schreibst
  `sqrt(16)` ohne Vorsatz und bekommst `4.0`. `math` selbst wird durch diese Zeile nicht gebunden.
- `import math as m` bindet einen **Alias**, einen kürzeren Namen deiner Wahl, an das Modul.
  `m.floor(2.7)` ist derselbe Aufruf wie `math.floor(2.7)`.

Die letzte Zeile fragt mit `dir(math)` nach den Namen im Modul (<DocLink doc="dir" /> liefert sie als
sortierte Liste). `"sqrt"` steht darin, `"squareroot"` nicht, also gibt die Zeile `True False` aus.
`dir` hilft, wenn du vergessen hast, wie ein Name geschrieben wird.

## Der Speicher hinter den Imports

Drücke → oder **Abspielen**. Achte auf die Pfeile von den globalen Namen.

<StepPlayer spec={specs.imports} trace={traces.traces.imports} />

Achte auf diese Schritte:

- `import math` fügt `Global` den Namen `math` hinzu. Er zeigt auf ein **Modul**-Objekt, das mit dem
  Namen `math` gezeichnet ist.
- `from math import sqrt` fügt den Namen `sqrt` hinzu. Er zeigt auf ein Funktionsobjekt, nicht auf
  das Modul, und das Modul-Objekt bleibt, wo es ist.
- `import math as m` fügt einen dritten Namen hinzu, `m`, und er zeigt auf **dasselbe**
  Modul-Objekt wie `math`. Ein erneuter Import lädt keine zweite Kopie. Die letzte Zeile gibt
  `3.0 True` aus, denn `m is math` fragt, ob beide Namen auf ein Objekt zeigen.
- `math.pi * radius**2` findet mit dem Punkt `pi` im Modul, also ist `area` gleich
  `12.566370614359172`, und `print(round(area, 2))` zeigt `12.57`.
- `sqrt(25)` braucht keinen Vorsatz, und `side` ist `5.0`.

Imports stehen am Anfang eines Programms, wie in diesem Beispiel, damit man sofort sieht, welche
Module es benutzt.

<Predict code={examples.predict} output={"5 True\n4\n-1\n"}>

`ceil` rundet eine Zahl auf, `floor` rundet sie ab, jeweils zu einer ganzen Zahl. Was geben die
drei Zeilen aus?

</Predict>

<TryThis>

- Klicke auf **Code bearbeiten** und füge `print(sqrt)` als letzte Zeile hinzu. Die Ausgabe endet mit
  `<built-in function sqrt>`: Der Name `sqrt` zeigt auf ein Funktionsobjekt.
- Ändere `m.sqrt(9)` in `m.squareroot(9)`. Der Lauf bricht ab mit
  `AttributeError: module 'math' has no attribute 'squareroot'`.

</TryThis>

## Warum `from math import *` nicht empfohlen wird

`from math import *` bindet **alle** öffentlichen Namen des Moduls auf einmal, und du siehst nicht
mehr, woher ein Name kommt.

<PythonPanel code={examples.clash} />

Python hat ein eigenes `pow`, und `pow(2, 3)` ist `8`. `math` hat ein anderes `pow`, das immer ein
Float liefert. Nach dem Stern-Import zeigt der Name `pow` auf das aus `math`, also gibt die erste
Zeile `8.0` aus: Ein Name, den du vorher benutzt hast, wurde stillschweigend ersetzt. Es geht auch
andersherum: `pi = 3` nach dem Import ersetzt das `pi` aus `math`, deshalb gibt die zweite Zeile
`3` aus, und ein `pi = 3` vor dem Stern-Import würde durch `3.141592653589793` ersetzt.
Beides gibt keinen Fehler, solche Fehler fallen also leicht nicht auf. Importiere die Namen, die du
brauchst, oder das Modul mit Vorsatz.

## Häufige Fehler

- **Ein falsch geschriebener Modulname.** `import maths` bricht ab mit
  `ModuleNotFoundError: No module named 'maths'`. Ein <DocLink doc="ModuleNotFoundError" /> heißt,
  dass Python kein Modul dieses Namens gefunden hat: Prüfe die Schreibweise.
- **Ein falsch geschriebener Name im Modul.** `math.squareroot(4)` bricht ab mit
  `AttributeError: module 'math' has no attribute 'squareroot'`. Ein <DocLink doc="AttributeError" /> heißt, dass das Objekt keinen solchen Namen hat: Schlage ihn mit
  `dir(math)` nach. Liegt der Tippfehler nahe an einem echten Namen, fügt Python einen Hinweis an,
  etwa bei `math.sqroot(4)`, das mit `Did you mean: 'sqrt'?` endet.
- **Der bloße Name nach `import math`.** `import math` bindet nur `math`, also bricht `sqrt(4)` ab
  mit `NameError: name 'sqrt' is not defined`. Schreibe `math.sqrt(4)` oder importiere `sqrt`
  direkt.

**Merke:** Ein Modul ist eine Datei voller Namen, und die Standardbibliothek ist die Sammlung, die
mit Python kommt. `import math` bindet einen Namen, der auf das Modul zeigt, und seine Namen
erreichst du mit einem Punkt. `from math import sqrt` bindet einen Namen direkt, `import math as m`
gibt dem Modul einen zweiten Namen, und ein Stern-Import verbirgt, woher Namen kommen. Der <DocLink doc="lib:index" /> listet alle auf.
