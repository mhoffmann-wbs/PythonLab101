<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
</script>

Ein Programm mit einigen hundert Zeilen in einer einzigen Datei ist unübersichtlich. Du weißt schon, wie
du es in **Module** aufteilst, je eine `.py`-Datei. Gibt es viele Module, legst du die, die
zusammengehören, in einen Ordner. Ein Ordner voller Module heißt **Paket** (englisch **package**), und
die Namen mit Punkt, die du von `os.path` oder `datetime.date` kennst, sind der Weg hinein. Die Idee
beschreibt <DocLink doc="tutorial:packages" />.

## Ein Ordner mit `__init__.py`

Ein **Paket** ist ein Ordner, der Module und eine Datei namens `__init__.py` enthält. Die Panels auf
dieser Seite beginnen mit einem kleinen Paket namens `shop`. Die Dateien über dem Code zeigen den Ordner,
vor jedem Dateinamen steht der Ordnername:

- `shop/__init__.py` hat eine Zeile, `print("shop is loading")`.
- `shop/prices.py` definiert `net_price(gross, rate=0.19)`: Die Funktion nimmt einen Preis mit Steuer und
  gibt den Preis ohne Steuer zurück, auf zwei Stellen gerundet.
- `shop/stock.py` enthält ein Dictionary `items` mit den Stückzahlen im Lager und `in_stock(name)`, das
  sagt, ob mindestens ein Stück da ist.

Dein Programm, `main.py`, ist der Code im Panel. Es liegt neben dem Ordner `shop`. Führe dieses aus:

<PythonPanel code={examples.dotted} files={files.shop} />

Es gibt drei Zeilen aus: `shop is loading`, `start` und `10.0`. Achte auf die Reihenfolge. Die Datei
`__init__.py` läuft **beim ersten Import** von irgendetwas aus dem Paket, also erscheint
`shop is loading` vor `start`, in der Zeile `import shop.prices`. Danach ist `shop` schon geladen, und
weitere Importe daraus führen `__init__.py` nicht noch einmal aus.

## Namen mit Punkt

In `import shop.prices` bedeutet der Punkt „das Modul `prices` im Paket `shop`“. Die Anweisung macht den
Namen `shop` verfügbar, und die Funktion erreichst du darüber: `shop.prices.net_price`. Python sucht das
Paket zuerst im Ordner deines Programms. `from … import` kennst du schon von einzelnen Modulen, mit Namen
mit Punkt funktioniert es genauso:

<PythonPanel code={examples.fromImport} files={files.shop} />

- `from shop.prices import net_price` holt einen Namen aus dem Modul `shop.prices`, also rufst du
  `net_price(23.8)` ohne Vorsilbe auf. Es gibt zuerst `shop is loading` aus, weil dies der erste Import
  aus dem Paket ist, und später `20.0`.
- `from shop import stock` holt das Modul `stock` aus dem Paket `shop`, also schreibst du
  `stock.in_stock("mug")`. Es gibt `False` aus, denn es sind keine Tassen mehr da.

Nach `from … import` kann ein Name also eine Funktion sein, eine Variable oder ein ganzes Modul. Was hinter
`import` steht, bekommst du, und was davor steht, ist der Ort, wo Python danach sucht.

<Predict code={examples.predict} files={files.shop} output={'shop is loading\nready\nTrue 5.0\n'}>

Was gibt dieses Programm aus, und in welcher Reihenfolge? Zähle, wie oft `shop is loading` vorkommt.

</Predict>

<TryThis>

- Ändere im ersten Panel `import shop.prices` in `import shop` und führe es aus. Der Lauf bricht mit
  `AttributeError: module 'shop' has no attribute 'prices'` ab: Der Import des Pakets lädt seine Module nicht,
  sondern nur die `__init__.py`.
- Ändere im selben Panel die letzte Zeile in `print(prices.net_price(11.9))`. Jetzt bricht es mit
  `NameError: name 'prices' is not defined` ab, denn `import shop.prices` macht nur `shop` bekannt.

</TryThis>

## Pakete von anderen

Die meisten Python-Programme nutzen Code, den andere geschrieben haben. Tausende Pakete liegen im
**Python Package Index**, kurz **PyPI** (unter pypi.org). Das Werkzeug, das ein Paket von dort holt und dorthin
legt, wo Python es findet, heißt **pip**. Du startest pip in einem **Terminal**, einem Fenster, in dem du
Befehle an deinen Computer tippst, nicht in einem Python-Programm. Es ist keine Python-Anweisung: Tippst du
sie in ein Programm oder in ein Panel auf dieser Seite, gibt es einen Fehler. So sieht eine Sitzung im
Terminal aus, mit `requests`, einem bekannten Paket, um mit Webseiten zu sprechen:

```bash
python -m pip install requests
python -m pip list
```

Die erste Zeile lädt `requests` und die Pakete, die es braucht, herunter und installiert sie. Die zweite
listet alles Installierte auf. Diese Zeilen führt diese Seite **nicht** aus. Es sind Befehle für das Terminal
auf deinem eigenen Computer, und ein späteres Kapitel, „Auf deinem Computer“, zeigt, wie du eines öffnest.
Nach der Installation funktioniert `import requests` in deinen Programmen wie ein Import eines Moduls der
Standardbibliothek. Die Anleitung <DocLink doc="installing" /> beschreibt pip ausführlich.

`python -m pip` heißt „führe das Modul `pip` mit diesem Python aus“. So ist das Paket für dasselbe Python
installiert, mit dem du deine Programme startest.

## requirements.txt

Ein Projekt, das mehrere Pakete braucht, listet sie in einer Textdatei auf, üblicherweise
`requirements.txt` genannt, eines pro Zeile:

```text
requests
rich
```

Mit `python -m pip install -r requirements.txt` im Terminal bekommt jeder denselben Satz. Du kannst auch
eine Version angeben, etwa `requests==2.32.3`, wenn das Programm genau diese braucht.

Noch ein Begriff: Verschiedene Projekte brauchen vielleicht verschiedene Versionen desselben Pakets, also
kann jedes Projekt seine eigene **virtuelle Umgebung** bekommen, einen privaten Ordner mit installierten
Paketen. Die Tutorial-Seite <DocLink doc="tutorial:venv" /> beschreibt sie, und ein späteres Kapitel zeigt
sie auf deinem Computer.

## Typische Fehler

- **Vergessen, dass `__init__.py` läuft.** Code darin, etwa ein `print`, läuft einmal beim ersten Import
  von irgendetwas aus dem Paket. Halte sie klein oder leer.
- **Erwarten, dass `import shop` dir `shop.prices` gibt.** Ein Untermodul wird nur geladen, wenn etwas es
  importiert: `import shop.prices` oder `from shop import prices`.
- **`pip install requests` in Python tippen.** Das ist ein Befehl für das Terminal, kein Python-Code. In
  Python ist dieselbe Zeile ein `SyntaxError`.
- **Die eigene Datei wie ein genutztes Paket benennen.** Eine Datei `requests.py` neben deinem Programm
  wird vor dem installierten `requests` gefunden, und `import requests` holt deine Datei.

**Merke:** Ein Paket ist ein Ordner mit Modulen und einer `__init__.py`, die beim ersten Import läuft.
`import shop.prices` gibt dir `shop.prices.net_price`, `from shop import stock` gibt dir das Modul `stock`.
Pakete anderer kommen von PyPI: `python -m pip install name` im Terminal, eine Liste davon in
`requirements.txt` und eine virtuelle Umgebung pro Projekt.
