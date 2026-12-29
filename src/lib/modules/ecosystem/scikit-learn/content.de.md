<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Eine Freundin fragt, wie viele Punkte sie bekommt, wenn sie fünf Stunden für eine Klausur lernt. Du hast
keine Formel, aber du weißt, was vier andere Leute nach einer, zwei, drei und vier Stunden erreicht haben.
Du siehst dir die Zahlen an, erkennst das Muster und schätzt. **Maschinelles Lernen** ist genau das, von
einem Programm erledigt: Es sieht sich Beispiele an, findet selbst eine Regel und wendet sie auf neue Fälle
an. **scikit-learn** (im Code `sklearn`) ist das Python-Paket, das viele fertige Verfahren dafür bietet.

scikit-learn gehört nicht zur Standardbibliothek. Es ist ein **Paket von Dritten**: Andere Leute schreiben
es, und du installierst es mit `python -m pip install scikit-learn` in einem Terminal von PyPI. Die
Python-Felder auf dieser Seite haben es schon: Der erste Lauf lädt es herunter, das dauert ein paar
Sekunden. Die eigene Dokumentation findest du auf scikit-learn.org.

Ein paar Wörter, die dir immer wieder begegnen:

- Ein **Modell** ist das Objekt, das die gelernte Regel enthält.
- **Training** (im Code: **fit**) ist der Schritt, in dem das Modell die Beispiele ansieht und lernt.
- Die **Merkmale** (englisch **features**) sind das, was du über jedes Beispiel weißt (gelernte Stunden).
  Das **Ziel** (**target**) ist das, was du vorhersagen willst (Punkte).
- **Vorhersagen** (**predict**) heißt, das trainierte Modell nach dem Ziel eines neuen Beispiels zu fragen.

## Fit und predict

<PythonPanel code={examples.fit} />

- `from sklearn.linear_model import LinearRegression` holt ein Modell aus dem Paket. Eine lineare
  Regression sucht eine gerade Linie durch die Beispiele.
- `hours = [[1], [2], [3], [4]]` ist eine Liste von Listen, und die doppelten Klammern sind wichtig. **Eine
  innere Liste ist ein Beispiel (eine Zeile), und jeder Wert darin ist ein Merkmal (eine Spalte).** Hier
  hat jedes Beispiel nur ein Merkmal, aber scikit-learn will immer die Tabellenform, also steht jede
  Stundenzahl in eigenen Klammern.
- `points = [50, 60, 70, 80]` ist das Ziel, ein Wert pro Beispiel, in derselben Reihenfolge.
- `model = LinearRegression()` erzeugt ein Modell, das noch nichts gelernt hat. `print(model)` zeigt
  `LinearRegression()`: Die repr nennt die Klasse, ohne Einstellungen in den Klammern. Es ist ein
  Objekt (siehe <DocLink doc="glossary:object" />) wie die im Kapitel über Objekte aus Bibliotheken.
- `model.fit(hours, points)` ist das Training: zuerst die Merkmale, dann das Ziel.
- `model.predict([[5]])` fragt nach einem neuen Beispiel mit 5 Stunden, wieder mit doppelten Klammern. Die
  Antwort ist ein Array mit einem Wert pro Beispiel. `prediction[0]` nimmt den ersten, und
  `round(float(...), 2)` macht daraus eine einfache Zahl mit zwei Nachkommastellen: `90.0` Punkte.

Fit und predict sind Methoden (<DocLink doc="glossary:method" />), die jedes scikit-learn-Modell hat. Wenn du sie für
ein Modell kannst, kannst du sie für alle.

## Die gefundene Regel

Ein trainiertes Modell merkt sich, was es gelernt hat, in Attributen mit einem Unterstrich am Ende:

<PythonPanel code={examples.rule} />

`model.coef_` enthält eine Zahl pro Merkmal: `10.0` Punkte mehr für jede weitere Stunde. `model.intercept_`
ist der Startpunkt der Linie bei null Stunden: `40.0`. Die Regel lautet also: Punkte = 40 + 10 · Stunden.
Für 5 Stunden sind das `90.0`, genau wie `predict` gesagt hat. Das Modell hat eine Regel gefunden, die du
auch von Hand hättest finden können. Bei Hunderten Beispielen und vielen Merkmalen geht das nicht mehr, und
dort hilft scikit-learn.

<Predict code={examples.predict} output={'140.0\n'}>

Das Modell wird mit denselben vier Beispielen trainiert. Was sagt es für 10 Stunden voraus?

</Predict>

<TryThis>

- Frage mehrere neue Beispiele auf einmal ab: `model.predict([[0], [5], [6]])` hat eine innere Liste pro
  Beispiel. Gehe die Antworten in einer Schleife durch und runde jede. Sie sind `40.0`, `90.0` und
  `100.0`.
- scikit-learn hat viele weitere Modelle mit demselben `fit` und `predict`. Ersetze im Feld mit der
  Schleife die erste Zeile durch `from sklearn.tree import DecisionTreeRegressor` und `LinearRegression()`
  durch `DecisionTreeRegressor()`. Ein **Entscheidungsbaum** lernt Regeln wie "mehr als 3.5 Stunden: 80
  Punkte" und sagt deshalb nie etwas jenseits der Beispiele voraus, die er gesehen hat: Jetzt sind die
  Antworten `50.0`, `80.0` und `80.0`.

</TryThis>

## Häufige Fehler

- **Eine flache Liste als Merkmale.** `model.fit([1, 2, 3], [1, 2, 3])` bricht mit
  `ValueError: Expected 2D array, got 1D array instead:` ab. Die Merkmale brauchen eine innere Liste pro
  Beispiel: `[[1], [2], [3]]`.
- **Vorhersagen vor dem Training.** `LinearRegression().predict([[5]])` bricht mit
  `sklearn.exceptions.NotFittedError: This LinearRegression instance is not fitted yet. Call 'fit' with appropriate arguments before using this estimator.`
  ab.
- **Einer Vorhersage blind vertrauen.** Ein Modell kennt nur die Beispiele, die es gesehen hat. Vier Leute,
  die ein bis vier Stunden gelernt haben, sagen wenig über jemanden, der 100 Stunden lernt: Die Linie
  sagt `1040.0` Punkte voraus, weit mehr, als eine Klausur hergibt. Je weiter ein neuer Fall von den Beispielen entfernt ist, desto
  weniger solltest du der Antwort glauben.
- **Merkmale und Ziel vertauschen.** `fit(features, target)`: Das erste Argument ist das, was du weißt, das
  zweite das, was du vorhersagen willst.

**Merke:** Maschinelles Lernen heißt, ein Modell lernt aus Beispielen eine Regel und sagt damit neue Fälle
voraus. In scikit-learn erzeugst du ein Modell, rufst `model.fit(features, target)` mit einer inneren Liste
pro Beispiel auf und fragst mit `model.predict(new_features)`. Dieselben zwei Methoden funktionieren für
jedes Modell im Paket.
