<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
	import specs from './traces.ts';
	import traces from './traces.generated.json';
</script>

Ein Rezept, eine Wettermessung oder die Einstellungen eines Spiels sind nicht flach: Sie haben benannte
Felder, und manche Felder enthalten Listen. Du weißt schon, wie Python solche Daten hält, nämlich mit Dicts
und Listen ineinander (siehe das Modul über das Kombinieren von Containern). **JSON** (JavaScript Object
Notation) ist dieselbe Idee als einfacher **Text**, damit man sie in einer Datei speichern oder an ein anderes
Programm schicken kann. Viele Websites, Apps und Werkzeuge tauschen Daten in diesem Format aus, und das Modul
`json` der Standardbibliothek wandelt es in Python-Objekte und zurück (siehe <DocLink doc="lib:json" />).

## Wie JSON aussieht

JSON hat nur wenige Bausteine, und jeder hat in Python eine Entsprechung:

| JSON        | Beispiel           | Python             |
| ----------- | ------------------ | ------------------ |
| Objekt      | `{"city": "Oslo"}` | `dict`             |
| Array       | `[1, 2, 3]`        | `list`             |
| String      | `"Oslo"`           | `str`              |
| Zahl        | `7` oder `-3.5`    | `int` oder `float` |
| true, false | `true`, `false`    | `True`, `False`    |
| null        | `null`             | `None`             |

Die Regeln sind streng: Strings und die Schlüssel eines Objekts stehen nur in **doppelten Anführungszeichen**,
Einträge werden durch Kommas getrennt, nach dem letzten steht keines, und die Wörter `true`, `false` und `null`
schreibt man klein.

## Text zu Python: json.loads

`json.loads(text)` liest einen JSON-**String** und gibt das Python-Objekt zurück, das er beschreibt
(<DocLink doc="json.loads" />; das `s` steht für string). Der Text unten ist ein Python-String mit einfachen
Anführungszeichen außen, und das JSON darin verwendet doppelte.

<PythonPanel code={examples.loads} />

Die erste Zeile gibt das Dict `{'city': 'Oslo', 'temp': -3.5, 'snow': True, 'wind': None, 'days': [1, 2]}` aus:
Python zeigt es in seiner eigenen Schreibweise, mit einfachen Anführungszeichen, `True` und `None`. Die zweite
Zeile gibt `<class 'float'> <class 'list'>` aus, und beide Vergleiche in der dritten Zeile sind `True`.

## Speicher-Schritte

Drücke → oder **Abspielen**, um ein Rezept von Text zu einem Dict, über eine Änderung und zurück zu Text zu verfolgen.

<StepPlayer spec={specs.recipe} trace={traces.traces.recipe} />

Achte auf diese Schritte:

- `text` hält einen langen String. Er besteht nur aus Zeichen, nach Schlüsseln lesen kann man darin noch nichts.
- `json.loads(text)` baut neue Objekte: ein Dict für das äußere `{…}` und eine **Liste** für `[…]`, auf die der
  Schlüssel `"items"` zeigt. Die Zahlen und kurzen Strings darin stehen direkt in ihren Einträgen. `recipe` zeigt auf das Dict.
- `recipe["items"][0]` liest in zwei Schritten: Das Dict liefert die Liste, die Liste liefert `'flour'`.
  `print(first)` zeigt `flour`.
- `recipe["servings"] = 6` und `.append("eggs")` ändern das Dict und die verschachtelte Liste an Ort und Stelle.
  `text` bleibt unverändert: Er war nur der Ausgangspunkt, und die Objekte haben keine Verbindung mehr zu ihm.
- `json.dumps(recipe)` baut aus dem aktuellen Zustand einen **neuen String**. Er zeigt `6` und die drei Zutaten
  und ist wieder ein `str`, bereit zum Speichern oder Senden.

## Python zu Text: json.dumps

`json.dumps(obj)` wandelt ein Python-Objekt in einen JSON-String (<DocLink doc="json.dumps" />). `True` wird
zu `true`, `None` wird zu `null`, und Strings bekommen doppelte Anführungszeichen. Mit `indent=2` entsteht ein
lesbarer, eingerückter Text über mehrere Zeilen.

<PythonPanel code={examples.dumps} />

Die erste Ausgabe ist eine Zeile, `{"city": "Oslo", "snow": true, "wind": null, "days": [1, 2]}`. Die zweite
sind dieselben Daten über mehrere Zeilen, jede Ebene um zwei Leerzeichen eingerückt.

Standardmäßig schreibt `dumps` nur einfache englische Buchstaben, Ziffern und Zeichen. Jedes andere
Zeichen, etwa ein Umlaut oder das Euro-Zeichen, wird zu einer **Escape-Sequenz**: `\u` und die Nummer
des Zeichens in Hexadezimal. `ensure_ascii=False` lässt die Zeichen, wie sie sind, und das liest sich
leichter:

<PythonPanel code={examples.umlauts} />

Die erste Zeile ist `{"name": "M\u00fcnchen", "price": "5 \u20ac"}`, die zweite
`{"name": "München", "price": "5 €"}`. Beides ist gültiges JSON, und `json.loads` macht aus beidem
wieder dasselbe Dict. Schreibst du solchen Text in eine Datei, öffne sie mit `encoding="utf-8"`.

## Ein Hin und Zurück verändert manches

Nicht jeder Python-Wert hat in JSON eine Entsprechung, deshalb kann ein Weg zu Text und zurück etwas anderes
liefern:

- JSON hat **kein Tupel**: Ein Tupel wird als Array geschrieben und kommt als **Liste** zurück.
- Die Schlüssel eines JSON-Objekts sind immer **Strings**: Der Schlüssel `1` wird als `"1"` geschrieben und
  kommt als String `'1'` zurück.

<PythonPanel code={examples.roundtrip} />

Der Text ist `{"1": "one", "pair": [3, 4]}`, und das daraus zurückgelesene Dict ist
`{'1': 'one', 'pair': [3, 4]}`.

## JSON in Dateien: json.load und json.dump

Dateien enthalten Text, und JSON ist Text, die beiden passen also zusammen. `json.load(f)` liest ein
JSON-Dokument aus einer offenen Datei (<DocLink doc="json.load" />), `json.dump(obj, f)` schreibt eines
(<DocLink doc="json.dump" />). Öffne die Datei mit <DocLink doc="open" /> in einem `with`-Block wie im Modul
über Textdateien und gib `encoding="utf-8"` an. Das Panel startet mit einer Datei `settings.json`. Das Programm
liest sie, ändert zwei Werte und schreibt sie mit `indent=2` zurück.

<PythonPanel code={examples.load} files={files.settings} />

Es gibt `7` aus, die alte Lautstärke. Danach enthält die Datei die neuen Werte über mehrere Zeilen, mit
`"volume": 9` und `"muted": true`: Der Modus `"w"` hat den alten Inhalt durch den neuen Text ersetzt.

## Ungültiger Text

Verstößt der Text gegen eine JSON-Regel, löst `json.loads` einen <DocLink doc="json.JSONDecodeError" /> aus.
Seine Meldung sagt, was falsch ist und wo. Der Fehler ist eine Art <DocLink doc="ValueError" />, `except ValueError`
fängt ihn also auch. So übersteht ein Programm eine kaputte Datei: Fehler fangen und auf einen Standardwert
zurückfallen.

<PythonPanel code={examples.invalid} />

Es gibt `Not valid JSON: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)` und
dann `{}` aus. Pythons einfache Anführungszeichen sind kein JSON.

<Predict code={examples.predict} output={"None\nFalse\n4\n[3.0, null]\n"}>

Ein JSON-Array mit einer Zahl, einem String, einem verschachtelten Array und einem Objekt, gelesen mit
`json.loads`. Was geben die vier Zeilen aus? Achte genau darauf, was aus `null` wird und wie `dumps` es zurückschreibt.

</Predict>

<TryThis>

- Klicke in der Schritt-Ansicht auf **Code bearbeiten** und ergänze `"vegan": false` im JSON-Text. Nach `json.loads`
  hat `recipe` einen vierten Eintrag, `'vegan': False`, und die letzte Zeile gibt `"vegan": false` aus.
- Ändere im Datei-Beispiel `json.dump(settings, f, indent=2)` in `json.dump(settings, f)`. Die Datei ist jetzt eine Zeile.
- Setze ein Komma hinter den letzten Eintrag des JSON-Texts in `text` und lies die Fehlermeldung.

</TryThis>

## Typische Fehler

- **Einfache Anführungszeichen im JSON-Text.** `{'volume': 7}` ist gültiges Python, aber kein JSON: `json.loads`
  löst `JSONDecodeError` aus mit `Expecting property name enclosed in double quotes: line 1 column 2 (char 1)`.
  Nimm doppelte Anführungszeichen.
- **Python-Schreibweise im JSON-Text.** `{"muted": True}` und `{"wind": None}` scheitern mit `Expecting value`. Im
  JSON-Text schreibst du `true` und `null`.
- **Ein Komma am Ende.** `{"a": 1,}` scheitert mit `Illegal trailing comma before end of object`.
- **`loads` und `load` oder `dumps` und `dump` verwechseln.** Die Versionen mit `s` arbeiten mit einem
  **String**: `json.loads(text)` und `json.dumps(obj)`. Die Versionen ohne `s` arbeiten mit einer offenen
  **Datei**: `json.load(f)` und `json.dump(obj, f)`.
- **Ein Tupel oder einen Zahlenschlüssel zurückerwarten.** Nach einem Hin und Zurück bekommst du eine Liste
  und den Schlüssel `'1'`.

**Merke:** JSON sind verschachtelte Daten als Text, mit Objekten, Arrays, Strings, Zahlen, `true`, `false` und
`null`, die zu `dict`, `list`, `str`, Zahlen, `True`, `False` und `None` passen. `json.loads(text)` und
`json.dumps(obj)` wandeln Strings, `json.load(f)` und `json.dump(obj, f)` tun dasselbe mit Dateien. Tupel kommen
als Listen zurück und Schlüssel als Strings, und ungültiger Text löst `JSONDecodeError` aus, einen `ValueError`. `ensure_ascii=False` hält Umlaute lesbar.
