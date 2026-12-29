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

Ein Programm, das alles in einer Datei erledigt, wird lang, und die Preisregeln, die du für ein Programm
geschrieben hast, braucht auch das nächste. Die Lösung: Code, der zusammengehört, kommt in eine eigene Datei
und wird dort, wo du ihn brauchst, **importiert**, genau wie `import math`. Bisher hast du Dateien importiert,
die andere geschrieben haben. Jetzt schreibst du die Datei selbst.

## Jede .py-Datei ist ein Modul

Ein **Modul** ist eine Python-Datei. Mehr ist es nicht: Eine Datei namens `prices.py` ist ein Modul namens
`prices`, also der Dateiname ohne `.py`. Beschrieben wird das in <DocLink doc="tutorial:modules" />. Hier
ist so eine Datei. Sie liegt neben `main.py`, der Datei, die du startest, deshalb findet `import prices` sie:

<PythonPanel code={examples.twice} files={files.prices} />

Über dem Panel siehst du `prices.py` mit einer Konstante `VAT` (dem Steuersatz, 20 %) und zwei Funktionen.
Das Panel selbst ist `main.py`. Starte es:

- `import prices` führt die ganze Datei `prices.py` von oben nach unten aus, darum erscheint zuerst
  `prices.py is loading`. Ausführen heißt: `VAT = 0.2` wird zugewiesen, und die beiden `def`-Anweisungen
  erzeugen ihre Funktionen.
- Das zweite `import prices` führt die Datei **nicht** noch einmal aus. Python merkt sich das Modul, das es
  schon importiert hat, darum erscheint `prices.py is loading` nur **einmal**, obwohl das Modul zweimal
  importiert wird.
- `prices.VAT` und `prices.with_vat(50)` suchen Namen **im** Modul, mit einem Punkt. Das Programm gibt
  `VAT: 0.2` und `Gross: 60.0` aus.

Die Anweisung selbst steht in <DocLink doc="reference:import" />.

## Das Modul ist ein Objekt

Drücke → oder **Play**. Die Schritt-für-Schritt-Ansicht zeigt nur die Zeilen von `main.py`; die Zeilen von
`prices.py` laufen im ersten Schritt mit.

<StepPlayer spec={specs.use} trace={traces.traces.use} files={files.prices} />

Achte auf diese Schritte:

- Zeile 1, `import prices`, lässt `prices` auf ein neues **Modul**-Objekt im Speicher zeigen. Seine Namen
  sind die Namen, die `prices.py` angelegt hat: `VAT`, `with_vat` und `net_price`. In der Ausgabe siehst
  du, dass das `print` der Datei in diesem Schritt gelaufen ist.
- `prices.VAT` in Zeile 3 heißt: "der Name `VAT` im Modul `prices`", und findet `0.2`.
- `prices.with_vat(50)` in Zeile 4 ruft die Funktion aus dem Modul auf, und `gross` zeigt auf `60.0`.

Ein Modul ist wie ein Namensraum (ein Ort, an dem Namen leben), den du mit einem Punkt erreichst, genauso
wie `math.pi`. Die Namen in deiner eigenen Datei bleiben getrennt von denen im Modul: Hätte `main.py` auch
ein `VAT`, wäre es ein anderes als `prices.VAT`.

## Nur einzelne Namen importieren

`from prices import net_price` kopiert den Namen `net_price` in deine Datei, du schreibst ihn also ohne
Präfix:

<PythonPanel code={examples.fromImport} files={files.prices} />

Es erscheint `prices.py is loading` und dann `50.0`: Die ganze Datei läuft, auch wenn du nur einen Namen
verlangst. Beachte, dass der Name `prices` selbst bei dieser Form nicht angelegt wird, nur `net_price`.

## Gestartet oder importiert: `__name__`

Python gibt jedem Modul eine Variable `__name__`. In der Datei, die du startest, ist sie der Text
`"__main__"`. In einem importierten Modul ist sie der Name des Moduls:

<PythonPanel code={examples.names} files={files.prices} />

Das gibt `prices.py is loading` aus, dann `__main__` (der Name in `main.py`), dann `prices` (der Name im
Modul). Die Python-Dokumentation zu <DocLink doc="lib:__main__" /> erklärt den besonderen Namen.

Damit lässt sich Code festhalten, der nur laufen soll, wenn die Datei **direkt** gestartet wird. Sieh dir das
Ende von `prices.py` an:

```python
if __name__ == "__main__":
    print("Testing prices.py")
    print(with_vat(50))
```

Importierst du `prices`, ist `__name__` gleich `"prices"`, die Bedingung ist falsch, und keine der beiden
Zeilen läuft. Darum erschien `Testing prices.py` in den Panels oben nicht. Startest du `prices.py` selbst, ist
`__name__` gleich `"__main__"`, und die Datei gibt `prices.py is loading`, `Testing prices.py` und `60.0`
aus. Ein Modul kann so einen kleinen Test oder eine Demo seiner Funktionen enthalten, die niemanden stört,
der es importiert. Beschrieben wird das in <DocLink doc="tutorial:modules-as-scripts" />.

<Predict code={examples.predict} files={files.prices} output={'prices.py is loading\n12.0\nTrue\n'}>

`main.py` importiert `prices` auf zwei Arten. Welche Zeilen werden ausgegeben? Was zeigt die letzte Zeile,
die die beiden Namen mit `is` vergleicht?

</Predict>

<TryThis>

- Füge im ersten Panel am Ende die Zeile `print("Net:", prices.net_price(60))` hinzu. Sie gibt `Net: 50.0`
  aus.
- Ändere im selben Panel `prices.VAT` im ersten `print` zu `prices.vat`. Der Lauf bricht ab mit
  `AttributeError: module 'prices' has no attribute 'vat'`: Groß- und Kleinschreibung zählt, und das Modul
  hat kein `vat` (siehe <DocLink doc="AttributeError" />). Die Meldung endet mit dem Hinweis
  `Did you mean: 'VAT'?`.
- Ersetze im Panel mit `from prices import net_price` die print-Zeile durch `print(prices.VAT)`. Der Lauf
  bricht ab mit `NameError: name 'prices' is not defined`, weil diese Form des Imports den Namen `prices`
  nicht angelegt hat.

</TryThis>

## Eine Datei wie ein Standardbibliotheks-Modul benennen

Python sucht bei `import` zuerst im Ordner deines Programms. Eine Datei darin **verdeckt** ein
Standardbibliotheks-Modul mit demselben Namen. Hier liegt neben `main.py` eine Hilfsdatei namens
`statistics.py`, und `main.py` will das echte <DocLink doc="lib:statistics" />:

<PythonPanel code={examples.shadow} files={files.shadow} />

Der Lauf bricht mit einem `AttributeError` ab: `module 'statistics' has no attribute 'mean'`. Python hat
deine Datei importiert, die `average` hat, aber kein `mean`. Benenne deine Datei um, etwa zu
`stats_helpers.py`, dann wird das echte Modul wieder gefunden. Im Terminal hängen neuere Python-Versionen
einen Hinweis an die Meldung: "consider renaming 'statistics.py' since it has the same name as the standard
library module named 'statistics'". Dasselbe kann mit `random.py` oder `string.py` passieren.

## Häufige Fehler

- **Eine Datei, die wie ein Standardbibliotheks-Modul heißt.** `random.py`, `statistics.py` und viele
  andere machen das echte Modul kaputt, und der Fehler zeigt sich an einer anderen Stelle (ein
  `AttributeError` oder ein gescheiterter Import) als die Ursache. Wähle Namen, die es in der
  Standardbibliothek nicht gibt.
- **Ein falsch geschriebener Modulname.** `import price` statt `import prices` bricht ab mit
  `ModuleNotFoundError: No module named 'price'` (siehe <DocLink doc="ModuleNotFoundError" />). Der Name muss
  der Dateiname ohne `.py` sein, und ein Dateiname mit Leerzeichen oder Bindestrich lässt sich gar nicht
  importieren.
- **Zu erwarten, dass ein Import die Datei erneut ausführt.** Das zweite `import prices` tut nichts. Eine
  Änderung in `prices.py` siehst du beim nächsten **Start** des Programms, nicht mitten im Lauf.
- **Zu viel Code oben im Modul.** Was in der Datei außerhalb von Funktionen steht, läuft beim Import, für
  jeden, der sie importiert. Setze solchen Code unter `if __name__ == "__main__":`.

**Merke:** Jede `.py`-Datei ist ein Modul, benannt wie die Datei ohne `.py`. `import prices` führt die Datei
einmal aus und gibt dir ein Modul-Objekt, und `prices.VAT` sucht einen Namen darin. `__name__` ist
`"__main__"` in der Datei, die du startest, und der Name des Moduls, wenn es importiert wird. Darum schützt
`if __name__ == "__main__":` Code, der nur direkt laufen soll. Nenne eine Datei nie wie ein
Standardbibliotheks-Modul.
