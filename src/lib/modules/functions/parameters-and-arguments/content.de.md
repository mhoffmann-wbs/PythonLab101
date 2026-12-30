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

Parameter und Argumente kennst du aus dem letzten Modul. Python hat mehrere Wege, die Argumente
eines Aufrufs den Parametern der Funktion zuzuordnen; dieses Modul zeigt sie und eine Falle.

## Positional, Schlüsselwort und Standardwert

- Ein **Positionsargument** wird nach seinem Platz zugeordnet: Das erste Argument geht an den ersten
  Parameter, das zweite an den zweiten und so weiter.
- Ein **Schlüsselwortargument** wird nach dem Namen zugeordnet: `unit="litre"` geht an den
  Parameter `unit`, egal wo es steht. Schlüsselwortargumente machen einen Aufruf lesbar und lassen
  dich Parameter überspringen.
- Ein **Standardwert** steht in der `def`-Zeile, `quantity=1`. Gibt ein Aufruf für den Parameter
  kein Argument an, gilt der Standardwert. Parameter ohne Standardwert stehen zuerst.

<PythonPanel code={examples.describe} />

Die Ausgabe ist `1 cup of tea`, `2 kg of flour` und `1 litre of milk`. Im ersten Aufruf ist nur
`item` angegeben, und `quantity` und `unit` nehmen ihre Standardwerte. Der zweite übergibt alle
drei nach Position. Der dritte übergibt `item` nach Position und überspringt `quantity`, dessen
Standardwert `1` bleibt, mit `unit` per Schlüsselwort. Der f-String baut aus den drei Namen den
zurückgegebenen Text. Die Möglichkeiten beschreiben <DocLink doc="tutorial:default-args" />
und <DocLink doc="tutorial:keyword-args" />.

<Predict code={examples.predict} output={"['x']\n['x', 'y']\n"}>

`add` hängt ein Element an die Liste `items` an und gibt sie zurück. Der zweite Parameter hat eine
leere Liste als Standardwert. Wie im Kapitel über Listen ändert `append` die Liste an Ort
und Stelle. Die beiden Aufrufe unten geben jeweils nur ein Element an. Was geben die beiden Zeilen
aus?

</Predict>

## Der Standardwert, der geteilt wird

Das Ergebnis überrascht die meisten: Der zweite Aufruf gibt `['x', 'y']` zurück. Ein Standardwert
wird **einmal** angelegt, wenn die `def`-Zeile läuft, und nicht bei jedem Aufruf neu. Die
Schritt-Ansicht zeigt, wo er lebt. Drück → oder **Abspielen**.

<StepPlayer spec={specs.trap} trace={traces.traces.trap} />

Achte auf diese Schritte:

- Nach `def add(item, items=[])` hält das **Funktionsobjekt** `add` die leere Liste als Standardwert
  für `items`. Der Pfeil von der Funktion zur Liste ist dieser Standardwert.
- Im ersten Aufruf zeigt `items` im Frame `add` auf genau dieselbe Liste: Es wurde
  kein Argument übergeben, also gilt der Standardwert. `append` verändert diese Liste, und `first`
  bekommt dieselbe Liste zurück.
- Im zweiten Aufruf zeigt `items` wieder auf dieselbe Liste, die noch `'a'` enthält. Jetzt enthält
  sie auch `'b'`, und `first` und `second` sind zwei Namen für eine Liste.

Ein Standardwert, der veränderbar ist (eine Liste, ein Dictionary), wird von allen Aufrufen geteilt,
die ihn benutzen. Die übliche Lösung ist der Standardwert `None` und eine frische Liste, die in der
Funktion angelegt wird. `is None` fragt, ob ein Name auf `None` zeigt:

<PythonPanel code={examples.fixed} />

Die Ausgabe ist `['x']` und `['y']`: Jeder Aufruf, der keine Liste bekommt, legt seine eigene an.

<TryThis>

- Führ die korrigierte Version aus und ruf `add("z", ["a"])` auf: Eine Liste, die du übergibst,
  wird so benutzt, wie sie ist.
- Drück in der Schritt-Ansicht auf **Code bearbeiten**, ruf im zweiten Aufruf `add("b", [])` auf
  und geh Schritt für Schritt durch. Ändert sich `first`?

</TryThis>

## Eine Funktion dokumentieren: der Docstring

Eine Funktion, die du oft benutzt, verdient eine kurze Beschreibung. Ist die erste Zeile des Rumpfs
ein String, behält Python ihn als **Docstring** der Funktion, ihre Dokumentation. Üblich sind
dreifache Anführungszeichen `"""` und ein Satz, der sagt, was die Funktion tut. Die eingebaute
Funktion `help` gibt die Dokumentation einer Funktion aus: ihre **Signatur** (den Namen mit seinen
Parametern) und den Docstring. Siehe <DocLink doc="tutorial:docstrings" /> und <DocLink doc="help" />.

<PythonPanel code={examples.documented} />

`help(area)` gibt `Help on function area in module __main__:` aus, dann die Signatur
`area(width, height)` und darunter den Docstring. `__main__` ist der Name, den Python dem laufenden
Programm gibt. Am Aufruf ändert der Docstring nichts: `area(4, 5)` ist weiterhin `20`.

## Nur-Schlüsselwort-Parameter

Ein einzelner `*` in der Parameterliste bedeutet: Jeder Parameter danach muss **per Schlüsselwort**
übergeben werden. Bei `def pay(amount, *, tip=0):` funktioniert `pay(20, tip=3)`, aber `pay(20, 3)`
wird abgelehnt, denn eine nackte `3` könnte ein Versehen sein. Solche Parameter heißen
**Nur-Schlüsselwort-Parameter** (englisch **keyword-only**); sie machen Aufrufe lesbar, wo eine Zahl
allein nichts sagen würde.

<PythonPanel code={examples.keywordOnly} />

Die Ausgabe ist `20` und `23`. Jetzt kannst du die Signaturen eingebauter Funktionen lesen.
`help(sorted)` zeigt `sorted(iterable, /, *, key=None, reverse=False)`:

- Ein `/` bedeutet das Gegenteil: Die Parameter davor sind **nur nach Position** erlaubt. Du
  schreibst `sorted([3, 1, 2])`, nie `sorted(iterable=[3, 1, 2])`.
- Nach dem `*` sind `key` und `reverse` Nur-Schlüsselwort-Parameter mit Standardwerten:
  `reverse=True` muss mit Namen geschrieben werden.

<PythonPanel code={examples.helpSorted} />

Die letzte Zeile gibt `[3, 2, 1]` aus. Das Tutorial beschreibt `/` und `*`
unter <DocLink doc="tutorial:special-parameters" />.

## Typische Fehler

- **Ein veränderbarer Standardwert.** `items=[]` wird zwischen Aufrufen geteilt, wie oben. Nimm
  `None` und lege die Liste in der Funktion an. Zahlen, Text und `None` lassen sich nicht an Ort
  und Stelle ändern, sie sind sichere Standardwerte.
- **Fehlende Argumente.** `describe()` bricht mit
  `TypeError: describe() missing 1 required positional argument: 'item'` ab. Zu viele Argumente
  ergeben `TypeError: describe() takes from 1 to 3 positional arguments but 4 were given`, und ein
  Schlüsselwort, das kein Parameter ist, ergibt
  `TypeError: describe() got an unexpected keyword argument 'size'`.
- **Einen Nur-Schlüsselwort-Parameter nach Position übergeben.** `pay(20, 3)` bricht mit
  `TypeError: pay() takes 1 positional argument but 2 were given` ab. Schreib `pay(20, tip=3)`.
- **Ein Positionsargument nach einem Schlüsselwortargument.** `describe(unit="kg", "flour")` wird
  abgelehnt, bevor etwas läuft: `SyntaxError: positional argument follows keyword argument`. Setz
  die Positionsargumente zuerst.

**Merke:** Argumente werden Parametern nach Position oder, mit `name=value`, nach Namen zugeordnet.
Ein Standardwert in der `def`-Zeile gilt, wenn der Aufruf kein Argument angibt. Standardwerte werden
einmal angelegt, also nimm nie einen veränderbaren Standardwert wie `[]`, sondern `None` und baue
die Liste in der Funktion. Ein Docstring dokumentiert eine Funktion für `help`; Parameter nach einem `*` werden
per Schlüsselwort übergeben, Parameter vor einem `/` nach Position.
