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

Ein **Dictionary** speichert Paare aus einem Schlüssel und einem Wert, und oft willst du alle
durchgehen: jede Punktzahl ausgeben, alle Preise addieren oder zählen, wie oft jedes Wort
vorkommt. Zählen ist die Aufgabe, die ein Dictionary am besten erledigt, deshalb kommt sie zuerst.
Schleifen stehen in Kapitel 3; dieses Modul verbindet sie mit Dictionaries.

## Zählen mit einem Dictionary

Fünf Leute haben für ihr Lieblingsobst gestimmt. Die Schleife unten baut ein Dictionary `counts`
mit einem Schlüssel pro Obstsorte und als Wert die Zahl ihrer Stimmen. Die Schlüsselzeile ist
`counts[vote] = counts.get(vote, 0) + 1`. Die Methode `get(key, default)` schlägt einen Schlüssel
nach wie `counts[key]`, liefert aber den Standardwert, wenn der Schlüssel fehlt, statt mit einem
Fehler zu stoppen. Eine Sorte, die zum ersten Mal vorkommt, bekommt also `0 + 1`, und eine bekannte
Sorte ihren alten Zählerstand plus 1. Drück → oder **Abspielen** und sieh zu, wie das Dictionary
wächst.

<StepPlayer spec={specs.counting} trace={traces.traces.counting} />

Achte auf diese Schritte:

- `counts = {}` legt ein leeres Dictionary an. Es steht noch nichts darin.
- Beim ersten Mal mit `vote` gleich `"apple"` bekommt das Dictionary seinen ersten Eintrag,
  `'apple': 1`.
- `"banana"` ist neu, also erscheint ein zweiter Eintrag. Die Einträge bleiben in der Reihenfolge,
  in der sie hinzukamen.
- Das zweite `"apple"` fügt keinen Eintrag hinzu: `counts.get("apple", 0)` ist `1`, und die
  Zuweisung schreibt `2` über den alten Wert desselben Schlüssels.
- `"cherry"` fügt einen dritten Eintrag hinzu, das letzte `"apple"` hebt seinen Zähler auf `3`,
  und `print` zeigt `{'apple': 3, 'banana': 1, 'cherry': 1}`.

Dasselbe Zählen geht auch mit einer Prüfung vorweg. `vote in counts` fragt, ob der Schlüssel
existiert (siehe <DocLink doc="reference:membership" />), und die beiden Zweige tun, was `get` in
einer Zeile getan hat:

<PythonPanel code={examples.ifelse} />

Beide Versionen geben dasselbe Dictionary aus. Die Form mit `get` ist kürzer, und du wirst ihr oft
begegnen.

<TryThis>

- Klick auf **Code bearbeiten** und ändere die erste Zeile in `votes = "banana"`. Über einen Text
  läuft die Schleife Buchstabe für Buchstabe, `counts` zählt jetzt also Buchstaben und endet als
  `{'b': 1, 'a': 3, 'n': 2}`.
- Ändere `counts.get(vote, 0) + 1` in `counts[vote] + 1`. Schon die erste Stimme stoppt das
  Programm mit `KeyError: 'apple'`, weil `counts` noch kein `"apple"` hat. Genau das vermeidet
  `get`.

</TryThis>

## Schlüssel, Werte und Paare

Eine `for`-Schleife über ein Dictionary liefert nacheinander seine **Schlüssel**, in der
Reihenfolge, in der sie hinzukamen. Zwei Methoden liefern die anderen Sichten: `values()` geht
über die Werte und `items()` über die Paare. Jedes Paar kommt als zwei Namen auf einmal an, wie in
`for name, score in scores.items()`. Dieses Aufteilen eines Paars in zwei Teile heißt Entpacken,
und das Modul über Tupel erklärt es. Beschrieben sind die Sichten in <DocLink doc="types:dict-views" />. Willst du die Schlüssel alphabetisch durchgehen, schleife über
`sorted(scores)`: Das baut eine sortierte Liste der Schlüssel (<DocLink doc="sorted" />) und lässt
das Dictionary unverändert.

<PythonPanel code={examples.loops} />

Die vier Schleifen geben aus: `Cleo`, `Ana`, `Ben` (die Schlüssel, in der Reihenfolge des
Dictionarys); dann `82`, `90`, `75` (die Werte); dann `Cleo 82`, `Ana 90`, `Ben 75` (die Paare);
und zuletzt `Ana`, `Ben`, `Cleo` (die Schlüssel, sortiert).

<Predict code={examples.predict} output={"8\nfig\n"}>

Welche zwei Dinge gibt dieses Programm aus? Überleg, was die erste Schleife aufaddiert und wonach
die zweite sucht.

</Predict>

## Ein Dictionary in einer Schleife aufbauen

Du musst nicht jedes Paar von Hand schreiben. Starte mit `{}` und füge pro Runde einen Schlüssel
mit `d[key] = value` hinzu, wie es die Zählschleife getan hat:

<PythonPanel code={examples.build} />

Das gibt `{1: 1, 2: 4, 3: 9}` aus: Die Schlüssel sind die Zahlen aus `range(1, 4)`, und jeder Wert
ist das Quadrat seines Schlüssels. Eine Zuweisung an einen vorhandenen Schlüssel ersetzt seinen
Wert, eine Zuweisung an einen neuen Schlüssel fügt einen Eintrag hinzu. Mehr zu beidem steht in <DocLink doc="tutorial:dictionaries" />, und die
Schleifentechniken sind in <DocLink doc="tutorial:looping" /> gesammelt.

## Häufige Fehler

- **Von einer Schleife Paare erwarten.** `for x in scores` liefert nur die Schlüssel. Nimm
  `scores.items()` für Paare und `scores.values()` für Werte.
- **Einen fehlenden Schlüssel in einem Zähler lesen.** `counts[vote] + 1` bricht beim ersten
  Auftreten eines Schlüssels mit einem `KeyError` ab. Nimm `counts.get(vote, 0) + 1` oder prüfe
  zuerst `vote in counts`.
- **Die Größe eines Dictionarys ändern, während du darüber schleifst.** Einträge hinzuzufügen oder
  zu löschen, während `for key in d` läuft, stoppt mit
  `RuntimeError: dictionary changed size during iteration`. Schleife stattdessen über eine Kopie
  der Schlüssel. `list(prices)` ist eine Liste der Schlüssel, also kann die Schleife unten mit
  `del prices[item]` gefahrlos Einträge entfernen. Übrig bleibt nur `{'tea': 3}`:

<PythonPanel code={examples.fix} />

- **Eine Zählvariable pro Ding.** Ein Dictionary mit einem Schlüssel pro Ding ersetzt
  eine Variable pro Ding, und es kommt auch mit Dingen zurecht, die du nicht erwartet hast.

**Merke:** `for key in d` schleift über die Schlüssel in Einfügereihenfolge, `d.values()` über die
Werte und `d.items()` über die Paare (`for k, v in d.items()`). `sorted(d)` liefert die Schlüssel
der Reihe nach. Zähle mit `counts[x] = counts.get(x, 0) + 1`. Füge keine Einträge hinzu und
entferne keine, während du über das Dictionary selbst schleifst: Schleife über `list(d)`.
