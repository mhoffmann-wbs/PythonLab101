<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Dein Programm soll das heutige Wetter in Berlin anzeigen. Die Daten liegen nicht auf deinem Computer: Ein
Wetterdienst hält sie auf einem Server bereit, und dein Programm muss sie erfragen. Jedes Mal, wenn du eine
Webseite öffnest, macht dein Browser genau das. **HTTP** ist das Regelwerk für dieses Gespräch. Dein
Programm schickt eine **Anfrage** (englisch **request**) an eine Adresse, eine **URL** wie
`https://api.example.com/weather?city=Berlin`, und der Server schickt eine **Antwort** (**response**)
zurück. Das Paket **requests** übernimmt das Fragen in einer einzigen Zeile.

requests gehört nicht zur Standardbibliothek. Es ist ein **Paket von Dritten**: Andere Leute schreiben es,
und du installierst es mit `python -m pip install requests` in einem Terminal von PyPI. Die eigene
Dokumentation findest du auf requests.readthedocs.io. Die Standardbibliothek hat ein Werkzeug für dieselbe
Aufgabe, <DocLink doc="lib:urllib.request" />, aber es braucht für dasselbe Ergebnis mehr Zeilen, und
deshalb greifen fast alle zu requests.

## Eine Anfrage und ihre Antwort

Eine Antwort enthält zwei Dinge, die du ständig brauchst. Der **Statuscode** ist eine Zahl, die sagt, wie es
gelaufen ist: `200` heißt "OK, hier sind deine Daten", `404` heißt "unter dieser Adresse gibt es nichts". Der
**Body** (Inhalt) sind die Daten selbst. Viele Webdienste, **APIs** genannt (eine Möglichkeit, wie Programme
mit einem Dienst sprechen), schicken ihre Daten als **JSON**, ein Textformat, das wie Python-Dictionaries
und -Listen aussieht. `.json()` macht aus diesem Text echte Python-Objekte:

```python
import requests

response = requests.get("https://api.example.com/weather?city=Berlin")
print(response.status_code)
if response.status_code == 200:
    data = response.json()
    print(data["temp"])
```

- `requests.get(url)` schickt die Anfrage und gibt das Antwortobjekt zurück. `get` ist die Art von Anfrage,
  die Daten abholt.
- `response.status_code` ist die Zahl: `200`, wenn alles gut ging.
- `response.json()` wandelt den Body in ein Dictionary oder eine Liste um. Ab dann arbeitest du mit dem, was
  du kennst: `data["temp"]`.

Dieser Block wird nur gezeigt, nicht ausgeführt: Die Python-Felder auf dieser Seite erreichen keine anderen
Websites. Auf deinem eigenen Computer würde er mit einer echten URL zuerst `200` und dann die Temperatur
ausgeben.

## Das JSON lesen

Ausführen kannst du hier die zweite Hälfte: den JSON-Text, den so ein Dienst zurückschickt, als String, und
daraus Python-Objekte. Die Standardbibliothek macht das mit <DocLink doc="json.loads" /> (`loads` heißt "load
from string", aus einem String laden). Hinter `response.json()` steckt derselbe Schritt.

<PythonPanel code={examples.parse} />

- `json.loads(text)` gibt hier ein Dictionary zurück, weil der JSON-Text mit einer geschweiften Klammer
  beginnt.
- `data["city"]` und `data["temp"]` lesen Werte über den Schlüssel, `18.5` kommt als Float an.
- `data["tags"][0]` geht in die Liste hinein: `rain`. `data["wind"]["speed"]` geht in das Dictionary im
  Dictionary: `12`. Das sind die verschachtelten Daten aus den Kapiteln über Dictionaries und JSON-Dateien:
  eine eckige Klammer pro Ebene.

<Predict code={examples.predict} output={'True\n5\n'}>

JSON schreibt `true` klein. Was geben diese beiden Zeilen aus, nachdem `json.loads` den Text in Python
umgewandelt hat?

</Predict>

<TryThis>

- Gib `list(data)` für das Dictionary `{"city": "Berlin", "temp": 18.5}` aus. Es zeigt die Schlüssel:
  `['city', 'temp']`. Bei einer neuen API sind die Schlüssel das Erste, was du dir ansiehst.
- Rechne mit einem Wert: `data["temp"] * 2` ist `37.0`. Die Werte kommen als echte Zahlen an, nicht als
  Text.

</TryThis>

## Häufige Fehler

- **Einfache Anführungszeichen in JSON.** JSON erlaubt nur doppelte. `json.loads("{'a': 1}")` bricht mit
  `json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)`
  ab.
- **Ein Schlüssel, den es nicht gibt.** `data["b"]` bei `{"a": 1}` bricht mit `KeyError: 'b'` ab. Gib erst
  die Schlüssel aus, wie oben.
- **Den Statuscode nicht prüfen.** Eine `404`-Antwort oder eine Fehlerantwort enthält kein Wetter. Prüfe
  `response.status_code == 200`, bevor du `response.json()` liest.
- **Vergessen, dass oben eine Liste stehen kann.** `json.loads('[1, 2]')` gibt die Liste `[1, 2]`, du
  greifst also mit einer Zahl zu, nicht mit einem Schlüssel.

**Merke:** requests schickt eine HTTP-Anfrage an eine URL: `requests.get(url)`. `response.status_code` sagt,
wie es lief (`200` ist OK, `404` nicht gefunden), und `response.json()` macht aus einem JSON-Body
Dictionaries und Listen, die du mit eckigen Klammern liest. Prüfe zuerst den Status. Die Standardbibliothek
hat `urllib.request` für dieselbe Aufgabe, aber requests ist die freundlichere Wahl.
