<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Für Python kannst du mehr als eine halbe Million Pakete installieren, und für fast jede Aufgabe gibt es
mehrere. Ein neues Projekt beginnt oft mit der Frage "was nehme ich dafür?". Eine Faustregel hilft, und sie
lautet: **Nimm das einfachste Werkzeug, das die Aufgabe erledigt.** Jedes Paket, das du hinzufügst, muss
installiert, gelernt und am Laufen gehalten werden. Du nimmst eines, wenn es seinen Platz verdient, nicht
vorher.

## Fang mit dem an, was Python schon hat

Python bringt die **Standardbibliothek** mit, eine große Sammlung von Modulen, die ohne Installation da sind
(<DocLink doc="tutorial:stdlib" /> führt durch sie hindurch). Sie liest CSV- und JSON-Dateien, rechnet
Statistiken, arbeitet mit Datum, Dateien und Text. Probiere sie zuerst:

<PythonPanel code={examples.stdlib} />

Die Funktion <DocLink doc="statistics.mean" /> liefert den Durchschnitt einer Liste, `20.5`, und `max` und `min` finden die
Extremwerte. Kein Paket, keine Installation, und der Code läuft überall, wo Python läuft. Für vier Werte
sind eine Liste und ein paar Funktionen das richtige Werkzeug.

## Wann ein Paket seinen Platz verdient

Jetzt dasselbe mit numpy:

<PythonPanel code={examples.numpy} />

Das Ergebnis ist dasselbe, und bei vier Werten bringt numpy nichts. Es lohnt sich, wenn die Daten groß sind
oder die Rechnung auf jeden Wert angewendet wird, wie bei `temps * 9 / 5 + 32` ohne Schleife. Die Frage
lautet nie "welches Werkzeug ist das beste", sondern "welches passt zu dieser Aufgabe und dieser Größe".

| Aufgabe                                                                        | Werkzeug                                                                 |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| Eine CSV- oder JSON-Datei lesen oder schreiben, kleine Rechnungen, Datum, Text | Die Standardbibliothek (`csv`, `json`, `statistics`, `math`, `datetime`) |
| Mit vielen Zahlen auf einmal rechnen, schnell                                  | numpy                                                                    |
| Mit einer Tabelle arbeiten: Spalten, Filtern, Gruppieren, Verbinden            | pandas                                                                   |
| Ein Diagramm oder Bild zeichnen                                                | matplotlib                                                               |
| Eine Website oder einen Webdienst nach Daten fragen                            | requests                                                                 |
| Ein Programm aus Beispielen eine Regel lernen und vorhersagen lassen           | scikit-learn                                                             |

Pakete bauen aufeinander auf: pandas benutzt numpy im Inneren, und scikit-learn nimmt numpy-Arrays und
pandas-Tabellen entgegen. Wenn du eines lernst, lernst du also auch, die anderen zu lesen.

<Predict code={examples.predict} output={'6\n6.0\n'}>

Dieselbe Liste geht durch `statistics.mean` und `np.mean`. Es kommt dieselbe Zahl heraus, aber sieht sie auf
dem Bildschirm gleich aus? Was geben die beiden Zeilen aus?

</Predict>

## Ein unbekanntes Paket beurteilen

Jeder kann ein Paket auf PyPI veröffentlichen, also sieh nach, bevor du installierst. Vier schnelle
Prüfungen:

- **Dokumentation.** Gibt es eine klare Seite, die erklärt, was es tut, mit Beispielen, die du verstehst?
- **Die PyPI-Seite.** Was sagt das Projekt über sich, wann war die letzte Version, welche Python-Versionen
  unterstützt es? Ein Paket, das seit Jahren unverändert ist, läuft vielleicht nicht mit dem heutigen
  Python.
- **Wird es gepflegt und genutzt?** Sieh dir das Repository des Projekts an: neue Änderungen, beantwortete
  Fragen, viele Nutzer. Ein Werkzeug, auf das sich viele verlassen, bekommt Fehlerkorrekturen und hat
  Antworten im Netz.
- **Brauchst du es überhaupt?** Wenn ein paar Zeilen Standardbibliothek die Aufgabe erledigen, lass das
  Paket weg.

Lies den Namen beim Installieren genau (`python -m pip install requests`). Es gibt Pakete mit fast gleichem
Namen, und ein Tippfehler kann das falsche installieren.

<TryThis>

- Ersetze im ersten Feld `statistics.mean(temps)` durch `sum(temps) / len(temps)`. Es gibt dasselbe `20.5`
  aus, für einen einfachen Durchschnitt braucht es also nicht einmal `statistics`.
- Nimm eine Aufgabe aus deinem Alltag (eine Liste von Ausgaben, ein Diagramm deiner Schritte, das Wetter
  heute) und suche ihre Zeile in der Tabelle.

</TryThis>

## Häufige Fehler

- **Ein Paket für eine Ein-Zeilen-Aufgabe installieren.** `sum(temps) / len(temps)` braucht gar kein
  Paket.
- **Das erste Suchergebnis nehmen.** Die erste Antwort im Netz benutzt vielleicht ein altes Paket oder eines,
  das du nicht brauchst. Prüfe die vier Punkte oben.
- **Zum größten Werkzeug greifen.** scikit-learn für etwas, das du mit einer Formel rechnen kannst, oder
  pandas für eine Liste mit fünf Zahlen macht nur alles schwerer.
- **Überall denselben Ergebnistyp erwarten.** `statistics.mean([4, 8, 6])` gibt `6`, `np.mean` gibt `6.0`.
  Die Pakete folgen eigenen Konventionen, also prüfe beim Wechsel, was zurückkommt (`print`, `type`).

**Merke:** Nimm zuerst die Standardbibliothek und füge ein Paket hinzu, wenn die Aufgabe es verlangt: numpy
für viele Zahlen, pandas für Tabellen, matplotlib für Bilder, requests für das Web, scikit-learn zum Lernen
aus Daten. Bevor du ein unbekanntes Paket installierst, prüfe seine Dokumentation, seine PyPI-Seite und ob
es gepflegt und genutzt wird.
