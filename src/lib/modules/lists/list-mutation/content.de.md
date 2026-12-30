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

Eine Liste ist zum Verändern da: Du fügst ein Lied hinzu, hakst eine Aufgabe ab, tauschst einen
Eintrag. Ein Objekt, das sich nach dem Anlegen ändern lässt, heißt **veränderbar** (englisch
**mutable**), und eine Liste ist veränderbar (eine Zahl oder ein Text nicht). Eine Liste **an Ort
und Stelle** zu ändern behält dasselbe Listenobjekt und ändert nur, was darin steht. Das klingt
harmlos, bis zwei Namen auf dieselbe Liste zeigen.

## Die Wege, eine Liste zu ändern

Jeder davon ändert die Liste selbst. Die meisten sind **Methoden**: Funktionen, die zu einem Objekt
gehören und mit einem Punkt aufgerufen werden, wie `tasks.append("sleep")`. Die Methoden
beschreibt <DocLink doc="tutorial:more-on-lists" />.

- `tasks[1] = "bake"` ersetzt das Element an Index 1. Der Index muss schon existieren.
- `append(x)` hängt `x` ans Ende, `insert(i, x)` fügt es vor Index `i` ein, und `extend(other)`
  hängt alle Elemente einer anderen Liste ans Ende.
- `remove(x)` löscht das erste Element, das gleich `x` ist.
- `pop()` löscht das letzte Element und gibt es zurück; `pop(i)` tut dasselbe für Index `i`.
- `del tasks[1]` löscht das Element an einem Index, ohne es zurückzugeben.
  Siehe <DocLink doc="tutorial:del" />.

<PythonPanel code={examples.methods} />

Die Ausgabe ist `['wash', 'sleep', 'walk']` und dann `nap stretch`. Schritt für Schritt wird `tasks`
von `['wash', 'cook', 'read']` zu `['wash', 'bake', 'read']` und nach `append` zu
`['wash', 'bake', 'read', 'sleep']`. `insert(0, "stretch")` setzt `stretch` nach vorn, `extend` hängt
`walk` und `nap` an, und `remove("read")` nimmt `read` heraus. `pop()` gibt das letzte Element
zurück, `nap`, und `pop(0)` das erste, `stretch`; beide verschwinden aus der Liste. `del tasks[1]`
entfernt `bake`. Führ es aus und setz nach einer beliebigen Zeile ein `print(tasks)` ein, um der
Liste zu folgen.

<Predict code={examples.predict} output={"[1, 2, 3, 4]\n[1, 2, 3]\n"}>

`b = a` und `c = a[:]` sehen beide nach einer Kopie aus. Dann ändert `b.append(4)` die Liste. Was
zeigen die beiden `print`-Zeilen?

</Predict>

## Zwei Namen, eine Liste, oder eine Kopie

`alias = playlist` kopiert die Liste nicht. Eine Zuweisung kopiert nie ein Objekt: Sie lässt den
Namen links auf das Objekt rechts zeigen. Beide Namen zeigen also auf **eine** Liste, und eine
Änderung über den einen Namen ist über den anderen zu sehen. Für eine zweite Liste musst du sie
verlangen: `playlist.copy()`, `list(playlist)` und `playlist[:]` bauen jeweils eine neue Liste mit
denselben Elementen. Drück → oder **Abspielen** und beobachte die Pfeile.

<StepPlayer spec={specs.playlist} trace={traces.traces.playlist} />

Achte auf diese Schritte:

- Nach `alias = playlist` gibt es weiterhin **eine** Liste, auf die zwei Pfeile zeigen. Es wurde
  nichts Neues angelegt.
- `alias.append("outro")` ändert diese eine Liste, und `print(playlist)` zeigt `outro`, obwohl der
  Code `playlist` nie beim Namen angefasst hat.
- `saved = playlist.copy()` legt ein **zweites** Listenobjekt mit denselben Elementen an. Ab hier
  hat `saved` eine eigene Liste.
- `playlist[0] = "opener"` ändert die erste Liste. `alias` sieht es, `saved` nicht: Es gibt weiter
  `['intro', 'song', 'outro']` aus.

Ob Teilen ein Vorteil oder eine Falle ist, hängt davon ab, was du wolltest: Es ist nützlich, wenn
mehrere Namen eine Liste sehen sollen, und ein Fehler, wenn du eine unabhängige Liste wolltest.
Funktionen teilen in einem späteren Kapitel eine Liste auf dieselbe Weise.

<TryThis>

- Klick auf **Code bearbeiten**, ersetz `alias = playlist` durch `alias = playlist.copy()` und geh
  noch einmal durch. Wie viele Listen gibt es jetzt, und was zeigt das erste `print`?
- Ändere `alias.append("outro")` in `alias = alias + ["outro"]`. Ändert sich `playlist`? Das `+`
  baut eine neue Liste, und `alias` zeigt nur auf sie, während `playlist` die alte behält.

</TryThis>

## `+=` ändert die Liste, `+` macht eine neue

Bei einer Zahl ist `x += 1` die Kurzform von `x = x + 1`: Eine Zahl kann sich nicht ändern, also
erzeugt Python eine neue und setzt den Namen um. Eine Liste kann sich ändern, und das macht einen
Unterschied. `+=` ändert eine Liste **an Ort und Stelle**, wie `extend`. `plan = plan + ["thu"]` baut
eine **neue** Liste und setzt nur den Namen `plan` um. Mit einem zweiten Namen auf der Liste kannst du
es sehen. Drück → oder **Play**.

<StepPlayer spec={specs.plusEquals} trace={traces.traces.plusEquals} />

- `plan += ["wed"]` hängt `wed` an die eine Liste, die beide Namen teilen. Es entsteht keine neue
  Liste, also zeigt auch `week` `wed`, und `plan is week` ist weiterhin `True`.
- `plan = plan + ["thu"]` baut eine zweite Liste mit vier Elementen und setzt `plan` auf sie um.
  `week` behält die alte Liste: Es gibt `['mon', 'tue', 'wed']` aus, und `plan is week` ist jetzt
  `False`.

## Typische Fehler

- **Glauben, `b = a` kopiere.** Es gibt einer Liste einen zweiten Namen, wie oben. Nimm `a.copy()`.
- **Das Ergebnis einer ändernden Methode speichern.** `append`, `insert`, `extend` und `remove`
  ändern die Liste und geben `None` zurück, also lässt `items = items.append(3)` den Namen `items`
  auf `None` zeigen. Schreib einfach `items.append(3)`.
- **`remove` von etwas, das nicht da ist.** `[1].remove(2)` bricht mit
  `ValueError: list.remove(x): x not in list` ab. Prüf vorher mit `in`, wenn es fehlen kann.
- **`pop` bei einer leeren Liste.** `[].pop()` ergibt `IndexError: pop from empty list`, und ein zu
  großer Index ergibt `IndexError: pop index out of range`.
- **Zuweisen an einen Index, den es nicht gibt.** `items[3] = 0` bei einer Liste mit einem Element
  ergibt `IndexError: list assignment index out of range`, ebenso `del items[2]`. Nimm `append`, um
  die Liste länger zu machen.
- **`+=` mit einem Text.** `items += "jam"` fügt die Zeichen einzeln hinzu: `['milk', 'j', 'a', 'm']`,
  denn `+=` nimmt die Elemente dessen, was es bekommt, und die Elemente eines Texts sind seine
  Zeichen. Schreib `items.append("jam")` oder `items += ["jam"]`. (`items + "jam"` ist dagegen ein
  `TypeError`.)
- **Eine Liste ändern, während du sie durchläufst.** Elemente in `for item in items` zu entfernen
  überspringt Elemente: Wer `[1, 2, 3, 4]` durchläuft und jedes Element entfernt, behält
  `[2, 4]`. Durchlaufe eine Kopie (`for item in items[:]`) oder baue eine neue Liste.

**Merke:** Eine Liste ist veränderbar: `items[i] = x`, `append`, `insert`, `extend`, `remove`, `pop`
und `del` ändern sie an Ort und Stelle. `b = a` gibt einer Liste zwei Namen, eine Änderung über
einen zeigt sich also bei beiden. `a.copy()`, `list(a)` und `a[:]` machen eine neue Liste.
`a += [x]` ändert die Liste an Ort und Stelle, `a = a + [x]` macht eine neue.
