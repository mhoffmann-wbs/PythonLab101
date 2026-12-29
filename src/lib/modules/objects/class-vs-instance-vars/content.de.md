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

Ein Objekt hält seine eigenen Daten in **Attributen**, gesetzt mit `self.name = name`. Auch eine
Klasse kann Daten halten: Ein Name, der im Klassenkörper außerhalb jeder Methode zugewiesen wird,
ist eine **Klassenvariable**. Sie existiert **einmal**, am Klassenobjekt, und jedes aus der Klasse
gemachte Objekt kann sie sehen. Ein mit `self.x = …` gesetzter Wert ist eine **Instanzvariable**:
Sie gehört nur einem Objekt. In diesem Modul geht es darum, welche Python findet und was passiert,
wenn du eine von beiden änderst. Beide beschreibt <DocLink doc="tutorial:class-instance-variables" />.

## Wo Python nachsieht

Schreibst du `rex.kind`, sieht Python zuerst im Objekt `rex` nach. Hat `rex` kein Attribut `kind`,
sieht es in der Klasse von `rex` nach. Ein Objekt kann also eine Klassenvariable lesen, als wäre
sie seine eigene. <DocLink doc="vars" /> zeigt, was ein Objekt selbst hält: ein Dictionary seiner
eigenen Attribute.

<PythonPanel code={examples.lookup} />

Die Ausgabe ist `dog`, dann `{'name': 'Rex'}`, dann `False`. `rex.kind` funktioniert, obwohl `kind`
nicht an `rex` gespeichert ist: `vars(rex)` enthält nur `name`, und `"kind" in vars(rex)` ist
`False`. Der Wert kommt aus der Klasse `Dog`.

## Eine Klassenvariable, zwei Objekte

Die Schrittfolge macht die Klasse zu einem echten Objekt im Speicher, mit ihren Klassenvariablen
und Methoden darin. Drück → oder **Abspielen**.

<StepPlayer spec={specs.shadow} trace={traces.traces.shadow} />

Achte auf diese Schritte:

- Nach der `class`-Anweisung enthält der Kasten `Dog` die Namen `kind`, `count` und die Methode
  `__init__`. Ein Dog-Objekt gibt es noch nicht. Die ganze Anweisung ist ein Schritt: Python
  führt die eingerückten Zeilen einmal aus, und die Namen, die sie zuweisen, werden zum Inhalt der Klasse.
- In `__init__` legt `self.name = name` `name` am **neuen Objekt** ab. `Dog.count += 1` ändert
  `count` an der **Klasse**: Nach dem ersten Dog ist es `1`, nach dem zweiten `2`. Jeder Dog sieht
  diese eine Zahl, sie zählt also die gemachten Objekte.
- `b.kind = "wolf"` ändert nicht die Klasse. Es legt ein neues Attribut `kind` allein an `b` an.
  Die Klasse hält weiter `"dog"`, und `a` hat kein eigenes `kind`, also zeigt `print(a.kind, b.kind)`
  `dog wolf`. Das Attribut an `b` **verdeckt** die Klassenvariable: Python findet es zuerst.
- `Dog.kind = "pet"` ändert die Klassenvariable. `a` hat keine eigene und liest jetzt `pet`; `b`
  liest weiter `wolf`, weil sein eigenes Attribut Vorrang hat.

Lesen von `b.kind` sucht nach; Zuweisen `b.kind = …` schreibt immer an `b`. Willst du den Wert für
alle ändern, weise über den Klassennamen zu, wie in `Dog.kind = "pet"`.

<Predict code={examples.predict} output={"1 1 0\n"}>

`self.total += 1` ist Kurzschreibweise für `self.total = self.total + 1`. Die rechte Seite liest
`total` aus der Klasse, die linke weist dem Objekt zu. Was zeigen die beiden Objekte und die
Klasse?

</Predict>

`self.total += 1` liest `0` aus der Klasse und legt dann ein Instanzattribut `total` mit `1` an
genau diesem Objekt an. Der Zähler der Klasse wird nie angefasst und bleibt `0`. Um an der Klasse zu
zählen, nenne die Klasse: `Counter.total += 1`.

## Eine Liste, die alle teilen

Eine Klassenvariable, die ein **veränderbares** Objekt ist, hat eine schärfere Kante. Der Name
`tricks` unten wird einmal im Klassenkörper zugewiesen, es gibt also **eine** Liste für die ganze
Klasse.

<StepPlayer spec={specs.shared} trace={traces.traces.shared} />

Achte auf diese Schritte:

- Nach der `class`-Anweisung enthält die Klasse `Dog` den Namen `tricks` mit einem Pfeil auf eine
  leere Liste, neben den beiden Methoden.
- Beide Objekte haben nur `name`. Keines hat ein eigenes `tricks`.
- In `learn` schlägt `self.tricks.append(trick)` `tricks` nach, findet die Liste der Klasse und
  ändert sie **an Ort und Stelle**. Es wird nichts an `self.tricks` zugewiesen, also entsteht kein
  Attribut an `a`.
- `print(b.tricks)` zeigt `['sit']`: Luna hat den Trick "gelernt", den Rex beigebracht bekam.

Das ist die geteilte Liste aus dem Kapitel über Listen, `b = a`, und der geteilte Standardwert aus
dem Kapitel über Funktionen: ein veränderbares Objekt mit mehreren Wegen dorthin. Die Lösung ist,
jedem Objekt in `__init__` eine eigene Liste zu geben, wo `self` das neue Objekt ist:

<PythonPanel code={examples.fixed} />

Die Ausgabe ist `['sit'] []`. Jetzt läuft `self.tricks = []` einmal pro Objekt und legt an jedem
eine **eigene** Liste an, also ändert `learn` nur die Liste von `a`. Nimm Klassenvariablen für
Werte, die für alle Objekte gleich sind (eine Bezeichnung, eine Grenze, einen Zähler), und `self`
für alles, was zu einem Objekt gehört.

<TryThis>

- Klick in der ersten Schrittfolge auf **Code bearbeiten** und häng `print(vars(b))` ans Ende an.
  Welche Attribute hält `b` selbst, und warum gehört `count` nicht dazu?
- Ändere in der zweiten Schrittfolge `self.tricks.append(trick)` in
  `self.tricks = self.tricks + [trick]` und geh noch einmal durch. Was zeigt `print(b.tricks)`
  jetzt? Das `+` baut eine neue Liste, und die Zuweisung legt sie an `a` ab, die Liste der Klasse
  bleibt also unverändert.

</TryThis>

## Typische Fehler

- **Erwarten, dass `obj.x = …` die Klassenvariable ändert.** Es legt ein Attribut an `obj` an, das
  die Klassenvariable nur für dieses Objekt verdeckt. Nimm `ClassName.x = …`.
- **`self.count += 1` für einen Zähler.** Es lässt den Zähler der Klasse in Ruhe und gibt jedem
  Objekt eine eigene Zahl, wie im Predict. Schreib `ClassName.count += 1`.
- **`count += 1` ohne Präfix.** In `__init__` ist das ein lokaler Name, nicht die Klassenvariable,
  und bricht mit `UnboundLocalError: cannot access local variable 'count' where it is not
associated with a value` ab. Klassenvariablen erreichst du über die Klasse oder `self`, nie über
  den bloßen Namen in einer Methode.
- **Eine Liste oder ein Dictionary im Klassenkörper.** `tricks = []` teilen alle Objekte. Leg sie
  in `__init__` mit `self.tricks = []` an.
- **Eine Klassenvariable in `vars(obj)` suchen.** Es listet nur die eigenen Attribute des Objekts,
  eine Klassenvariable steht dort also erst, nachdem ein Objekt sie verdeckt hat.

**Merke:** Eine Klassenvariable wird im Klassenkörper zugewiesen und lebt einmal an der Klasse; eine
Instanzvariable wird mit `self.x = …` gesetzt und lebt an einem Objekt. Lesen von `obj.x` sieht erst
im Objekt, dann in der Klasse nach. Zuweisen `obj.x = …` schreibt immer ans Objekt und verdeckt die
Klassenvariable; `ClassName.x = …` ändert sie für alle, die sie nicht verdecken. Eine veränderbare
Klassenvariable wie eine Liste teilen alle Objekte, also lege Listen pro Objekt in `__init__` an.
