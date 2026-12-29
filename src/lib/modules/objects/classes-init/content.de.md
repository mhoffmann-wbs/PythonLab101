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

Bisher hast du Typen benutzt, die Python mitbringt: `int`, `str`, `list`, `dict`. Ein Bankkonto gehört nicht
dazu: Es hat einen Besitzer und einen Kontostand, und man kann Geld einzahlen. Mit der Anweisung `class`
definierst du so einen Typ selbst (siehe <DocLink doc="reference:class" /> und den Glossar-Eintrag <DocLink doc="glossary:class" />). Eine **Klasse** ist eine Bauvorlage. Rufst du sie auf, etwa
`Account("Ada", 50)`, entsteht aus der Vorlage ein neues Objekt, eine **Instanz** der Klasse.

## Die Teile einer Klasse

Hier eine Klasse für ein Konto mit zwei Methoden:

<PythonPanel code={examples.account} />

Die Ausgabe ist `70 15`. Das macht jeder Teil:

- `class Account:` beginnt die Klasse. Nach den Namensregeln von PEP 8 schreibt man Klassennamen in
  `CapWords`: Jedes Wort beginnt mit einem Großbuchstaben, es gibt keine Unterstriche.
- `def __init__(self, owner, balance):` ist eine **Methode**, eine Funktion, die in einer Klasse definiert
  ist (siehe <DocLink doc="glossary:method" />). Der Name hat auf beiden Seiten doppelte Unterstriche: Es ist
  ein besonderer Name, den Python selbst aufruft. Schreibst du `Account("Ada", 50)`, macht Python ein neues,
  leeres Objekt und führt darauf `__init__` aus. `__init__` ist also der Ort, um das Objekt einzurichten
  (<DocLink doc="object.__init__" />).
- `self` ist der erste Parameter jeder Methode. Es ist das Objekt, mit dem die Methode arbeitet. In
  `__init__` ist es das brandneue Objekt; du übergibst es nie selbst, Python setzt es ein.
- `self.owner = owner` legt ein **Attribut** an diesem Objekt an, einen Namen, der zu ihm gehört (siehe <DocLink doc="glossary:attribute" />). Nach dem Punkt steht das Attribut, davor das Objekt, an dem es hängt.
  `owner` allein ist nur der Parameter, `self.owner` ist das Attribut, das bleibt.
- `deposit(self, amount)` ist eine gewöhnliche Methode. Bei `ada.deposit(20)` setzt Python `ada` in `self` und
  `20` in `amount` ein.

Das Modul über Objekte und Methoden hat gezeigt, dass `"abc".upper()` eine Methode eines Objekts aufruft.
Deine eigenen Methoden funktionieren genauso.

## Speicher-Schritte

Eine `class`-Anweisung erzeugt ein eigenes Objekt, die Klasse, die die Methoden hält. Drücke → oder
**Abspielen** und sieh, was die zwei Aufrufe von `Account` aufbauen.

<StepPlayer spec={specs.account} trace={traces.traces.account} />

Achte auf diese Schritte:

- Die `class`-Anweisung läuft in einem einzigen Schritt. Danach zeigt `Account` auf ein Klassenobjekt, und die
  Methoden `__init__` und `deposit` sind Funktionen, die dazu gehören. Von ihren Rümpfen ist noch nichts gelaufen.
- `Account("Ada", 50)` erzeugt ein neues Account-Objekt und ruft `__init__` mit einem eigenen Frame auf. `self`
  zeigt auf das neue Objekt, `owner` und `balance` auf die Argumente.
- `self.owner = owner` und `self.balance = balance` fügen dem Objekt, auf das `self` zeigt, die Attribute hinzu.
  Das Objekt wächst im Speicher.
- `__init__` gibt `None` zurück, sein Frame verschwindet, und `ada` zeigt auf das neue Objekt. Der zweite Aufruf
  macht dasselbe und gibt `bob` ein eigenes Objekt.
- `ada.deposit(20)` erzeugt einen Frame für `deposit`: `self` zeigt auf **dasselbe** Objekt wie `ada`, und `amount`
  ist `20`. `self.balance += amount` ändert nur den Kontostand von Adas Objekt. Der Kontostand von Bobs Objekt
  bleibt `10`, bis `bob.deposit(5)` läuft.

Jede Instanz hat ihre eigenen Attribute. Das bringt eine Klasse: eine Vorlage, viele Objekte, jedes mit eigenem
Zustand.

<Predict code={examples.predict} output={'2 1\n'}>

`morning` und `evening` sind zwei Instanzen von `Counter`. Jede startet bei 0 Schritten. Was gibt die letzte
Zeile aus?

</Predict>

## Was `ada.deposit(20)` wirklich ist

`ada.deposit(20)` ist eine Kurzform für `Account.deposit(ada, 20)`: Die Methode ist eine Funktion in der Klasse,
und die Punkt-Schreibweise übergibt das Objekt vor dem Punkt als erstes Argument. Probiere beide Wege aus und
sieh dir an, was Python für eine Instanz und ihren Typ anzeigt.

<PythonPanel code={examples.inspect} />

Die erste Zeile gibt `<class '__main__.Account'>` aus: Der Typ von `ada` ist die Klasse, die du definiert hast.
Die zweite gibt etwas wie `<__main__.Account object at 0x7f3a1c2b5d90>` aus, den Standardtext einer Instanz:
Klassenname und eine Adresse im Speicher. Die Adresse ist bei jedem Lauf anders. Sie sagt nicht viel, und das
Modul über Bibliotheksobjekte zeigt, wie eine Klasse etwas Nützlicheres ausgibt. Dann tun `Account.deposit(ada, 5)`
und `ada.deposit(5)` dasselbe, der Kontostand geht also von 50 auf 60.

<TryThis>

- Füge der Schritt-Ansicht ein drittes Konto `cy = Account("Cy", 0)` hinzu (**Code bearbeiten**), zahle darauf ein
  und sieh, wie ein drittes Objekt entsteht.
- Gib im ersten Beispiel am Ende `bob.owner` aus, ändere dann `ada.owner` in
  `"Ada L."` und gib beide Besitzer noch einmal aus.
- Ersetze `ada.deposit(20)` durch `Account.deposit(ada, 20)` und sieh, dass sich nichts ändert.

</TryThis>

## Typische Fehler

- **`self` in der Parameterliste vergessen.** Bei `def deposit(amount):` übergibt der Aufruf `ada.deposit(20)`
  zwei Werte (`ada` und `20`) an eine Funktion mit einem Parameter:
  `TypeError: Account.deposit() takes 1 positional argument but 2 were given`.
- **`balance = balance` statt `self.balance = balance` schreiben.** Das weist den Parameter nur sich selbst zu.
  Das Objekt bekommt kein Attribut, und der Wert geht verloren, wenn `__init__` endet. Später scheitert
  `ada.balance` mit `AttributeError: 'Account' object has no attribute 'balance'`.
- **`self.` beim Lesen eines Attributs in einer Methode weglassen.** `print(balance)` sucht einen normalen Namen,
  nicht das Attribut: `NameError: name 'balance' is not defined. Did you mean: 'self.balance'?`. Schreibe `self.balance`.
- **Die Klasse ohne die Argumente aufrufen, die `__init__` braucht.** `Account("Ada")` scheitert mit
  `TypeError: Account.__init__() missing 1 required positional argument: 'balance'`. Die Argumente des Aufrufs
  gehen nach `self` an `__init__`.

**Merke:** Eine `class` definiert eine Bauvorlage, und ihr Aufruf erzeugt eine Instanz. `__init__` läuft
automatisch auf dem neuen Objekt, und `self` ist dieses Objekt: `self.balance = balance` gibt ihm ein Attribut.
Methoden sind Funktionen in der Klasse mit `self` zuerst, und `ada.deposit(20)` bedeutet
`Account.deposit(ada, 20)`. Jede Instanz hat ihre eigenen Attribute. Klassennamen schreibt man in `CapWords`.
