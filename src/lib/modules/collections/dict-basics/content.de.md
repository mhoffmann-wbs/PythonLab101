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

Ein Café hat eine Preisliste: Neben jedem Artikel steht sein Preis. Du fragst nie nach „dem dritten
Preis“, sondern nach dem Preis **für Tee**. Eine Liste findet Dinge über ihre Position, und das ist
umständlich, wenn du nur einen Namen kennst. Ein **Dictionary** (Typ `dict`) findet Dinge über
einen Namen, den du selbst wählst. Es enthält **Einträge**, und jeder Eintrag ist ein Paar: ein
**Schlüssel** (der Name, unter dem du nachschlägst) und der **Wert**, der darunter gespeichert ist
(das, was du zurückbekommst). Ein Telefonbuch funktioniert genauso: Name hinein, Nummer heraus.
Das Dictionary beschreibt <DocLink doc="tutorial:dictionaries" />.

## Ein Dictionary schreiben, lesen und prüfen

Ein Dictionary schreibst du in geschweiften Klammern, mit `Schlüssel: Wert`-Paaren, durch Kommas
getrennt: `{"tea": 2.5, "cake": 3.0}`. Eckige Klammern mit einem Schlüssel schlagen einen Wert nach,
dieselbe Schreibweise wie der Index einer Liste, nur mit einem Schlüssel statt einer Position.

- `prices["tea"]` gibt den Wert, der unter `"tea"` gespeichert ist.
- `prices.get("coffee")` schlägt ebenfalls einen Schlüssel nach, gibt aber `None`, wenn der
  Schlüssel fehlt, statt abzubrechen. `prices.get("coffee", 0)` gibt einen eigenen
  **Standardwert** statt `None`.
- `"cake" in prices` ist `True`, wenn der Schlüssel vorhanden ist. Es prüft die **Schlüssel**,
  nie die Werte.
- `len(prices)` zählt die Einträge.

<PythonPanel code={examples.lookup} />

Die Ausgabe ist `2.5`, dann `None`, dann `0`, dann `True False`, dann `2`. Die Prüfung
`3.0 in prices` ist `False`, obwohl `3.0` ein Wert im Dictionary ist: `in` fragt nur nach
Schlüsseln.

Ein fehlender Schlüssel ist bei eckigen Klammern ein Fehler. `prices["coffee"]` bricht mit
`KeyError: 'coffee'` ab. Ein <DocLink doc="KeyError" /> nennt den fehlenden Schlüssel. Nimm `get`
oder prüfe vorher mit `in`, wenn der Schlüssel fehlen kann.

## Ein Dictionary verändern

Ein Dictionary ist veränderbar wie eine Liste und wird an Ort und Stelle verändert:

- `stock["tea"] = 4` setzt den Wert unter einem Schlüssel. Gibt es den Schlüssel, wird sein Wert
  **ersetzt**. Gibt es ihn nicht, kommt ein **neuer Eintrag** am Ende hinzu.
- `del stock["cake"]` entfernt einen Eintrag, und `stock.pop("cake")` entfernt ihn und gibt den Wert
  zurück, wie `pop` bei einer Liste. Beides bricht mit einem `KeyError` ab, wenn der Schlüssel fehlt.

Zwei weitere Regeln. Ein Schlüssel kommt **nur einmal** vor: Weist du einem Schlüssel noch einmal
etwas zu, wird sein Wert ersetzt, und ein Dictionary, das mit demselben Schlüssel zweimal
geschrieben wird, behält nur den letzten Wert. Und ein Dictionary behält seine Einträge in der
Reihenfolge, in der sie **zuerst hinzugefügt** wurden.

<PythonPanel code={examples.remove} />

`pop("cake")` gibt `2` zurück, die erste Zeile gibt also `2 {'tea': 5}` aus. In `colors` steht
`"red"` zweimal. Das Dictionary behält einen `red`-Eintrag, an der Stelle, an der `red` zuerst kam,
mit dem späteren Wert: `{'red': 3, 'blue': 2}`, und `len(colors)` ist `2`.

## Ein Dictionary, zwei Namen

Drücke → oder **Abspielen**. Das Dictionary wird als **ein** Objekt gezeichnet, und jeder Eintrag
zeigt einen Schlüssel und seinen Wert.

<StepPlayer spec={specs.stock} trace={traces.traces.stock} />

Achte auf diese Schritte:

- Nach `stock = {...}` gibt es ein Dictionary mit zwei Einträgen, `'tea'` und `'cake'`.
- `shop = stock` gibt demselben Dictionary einen zweiten Namen. Wie bei Listen kopiert die Zuweisung
  nicht: Es gibt weiterhin ein Dictionary, auf das zwei Pfeile zeigen.
- `stock["tea"] = count - 1` ändert den Wert unter `'tea'` von `5` auf `4`. Der Eintrag bleibt an
  seinem Platz, nur sein Wert ist neu.
- `shop["scone"] = 7` fügt einen neuen Eintrag `'scone'` am Ende hinzu. Er entstand über `shop`,
  und `print(stock)` zeigt ihn: `{'tea': 4, 'cake': 2, 'scone': 7}`.
- `del stock["cake"]` entfernt den Eintrag `'cake'`, und auch `shop` hat ihn nicht mehr, deshalb
  ist `shop.get("cake")` gleich `None` und die Ausgabezeile lautet `None 4`.

Für ein unabhängiges Dictionary musst du eines anfordern: `stock.copy()` baut ein neues Dictionary
mit denselben Einträgen, wie bei einer Liste.

<Predict code={examples.predict} output={"{'soup': 6, 'salad': 6, 'pasta': 8}\n3\n"}>

Eine Speisekarte beginnt mit zwei Einträgen. Drei Zeilen verändern sie dann. Welche Einträge hat
`menu` am Ende, in welcher Reihenfolge, und was gibt `len(menu)`?

</Predict>

<TryThis>

- Klicke auf **Code bearbeiten**, ersetze `shop = stock` durch `shop = stock.copy()` und gehe die
  Schritte noch einmal durch. Wie viele Dictionaries gibt es jetzt, und was zeigt das erste `print`?
- Füge `print(stock["cake"])` als letzte Zeile hinzu. Der Lauf bricht mit `KeyError: 'cake'` ab,
  weil dieser Eintrag gelöscht wurde.

</TryThis>

## Zwei Listen zu einem Dictionary

Daten kommen oft als zwei Listen, die zusammengehören: die Namen in der einen, die Preise in der
anderen, in derselben Reihenfolge. Die eingebaute Funktion <DocLink doc="zip" /> geht beide
gleichzeitig durch, wie ein Reißverschluss (zip), und gibt **Paare** heraus: das erste Element jeder
Liste, dann das zweite und so weiter. Die Paare sind Tupel, also nimmt eine `for`-Schleife sie mit
zwei Namen auseinander.

<PythonPanel code={examples.zipped} />

Die Schleife gibt `soup 6`, `salad 6` und `pasta 8` aus. Dann baut <DocLink doc="dict" /> aus
denselben Paaren ein Dictionary: Der erste Teil jedes Paars wird der Schlüssel, der zweite sein Wert.
Die letzte Zeile ist `{'soup': 6, 'salad': 6, 'pasta': 8}`.

<TryThis>

- Füg `dishes` ein viertes Gericht hinzu, `"cake"`, aber keinen vierten Preis. `zip` hört am Ende der
  kürzeren Liste auf, also fällt der Kuchen ohne jede Meldung weg.
- Schreib jetzt `zip(dishes, prices, strict=True)` in die Schleife. Bei unterschiedlich langen Listen
  bricht sie mit `ValueError: zip() argument 2 is shorter than argument 1` ab.

</TryThis>

## Häufige Fehler

- **Einen fehlenden Schlüssel mit eckigen Klammern nachschlagen.** `prices["coffee"]` gibt
  `KeyError: 'coffee'`. Nimm `prices.get("coffee")`, wenn ein fehlender Schlüssel normal ist.
- **Erwarten, dass `in` die Werte durchsucht.** `"2.5" in prices` und `2.5 in prices` sind beide
  `False`: Nur Schlüssel zählen.
- **Eine Liste als Schlüssel benutzen.** `{[1, 2]: "x"}` bricht mit
  `TypeError: cannot use 'list' as a dict key (unhashable type: 'list')` ab. Das ist ein
  Typfehler, <DocLink doc="TypeError" />: Ein Schlüssel muss **hashbar** sein
  (siehe <DocLink doc="glossary:hashable" />). Vorerst heißt das: ein Objekt, das sich nicht
  verändern lässt, etwa eine Zahl oder ein Text. Eine Liste kann sich ändern, also lehnt Python sie
  ab. Für Werte gibt es diese Grenze nicht: Eine Liste ist als Wert in Ordnung.
- **Einen Schlüssel zweimal löschen.** `del stock["cake"]` und `stock.pop("cake")` brechen beide
  mit `KeyError: 'cake'` ab, wenn der Schlüssel schon weg ist. `stock.pop("cake", 0)` nimmt einen
  Standardwert und bricht nicht ab.
- **Glauben, `b = a` kopiere.** Es gibt einem Dictionary zwei Namen, eine Änderung über einen
  der beiden zeigt sich also in beiden. Nimm `a.copy()`.

**Merke:** Ein Dictionary speichert Werte unter eindeutigen, unveränderlichen Schlüsseln: `d[key]`
liest, `d[key] = value` ersetzt oder fügt hinzu, `del` und `pop` entfernen, `get(key, default)`
liest ohne Abbruch, und `in` und `len` arbeiten mit den Schlüsseln. Ein fehlender Schlüssel in
`d[key]` ist ein `KeyError`, und ein Dictionary mit zwei Namen ändert sich für beide.
`dict(zip(keys, values))` baut eines aus zwei Listen.
