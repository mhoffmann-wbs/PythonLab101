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
leere Liste als Standardwert. Eine **Liste** hält mehrere Werte der Reihe nach; `append` hängt einen
ans Ende an. Die beiden Aufrufe unten geben jeweils nur ein Element an. Was geben die beiden Zeilen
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

## Typische Fehler

- **Ein veränderbarer Standardwert.** `items=[]` wird zwischen Aufrufen geteilt, wie oben. Nimm
  `None` und lege die Liste in der Funktion an. Zahlen, Text und `None` lassen sich nicht an Ort
  und Stelle ändern, sie sind sichere Standardwerte.
- **Fehlende Argumente.** `describe()` bricht mit
  `TypeError: describe() missing 1 required positional argument: 'item'` ab. Zu viele Argumente
  ergeben `TypeError: describe() takes from 1 to 3 positional arguments but 4 were given`, und ein
  Schlüsselwort, das kein Parameter ist, ergibt
  `TypeError: describe() got an unexpected keyword argument 'size'`.
- **Ein Positionsargument nach einem Schlüsselwortargument.** `describe(unit="kg", "flour")` wird
  abgelehnt, bevor etwas läuft: `SyntaxError: positional argument follows keyword argument`. Setz
  die Positionsargumente zuerst.

**Merke:** Argumente werden Parametern nach Position oder, mit `name=value`, nach Namen zugeordnet.
Ein Standardwert in der `def`-Zeile gilt, wenn der Aufruf kein Argument angibt. Standardwerte werden
einmal angelegt, also nimm nie einen veränderbaren Standardwert wie `[]`, sondern `None` und baue
die Liste in der Funktion.
