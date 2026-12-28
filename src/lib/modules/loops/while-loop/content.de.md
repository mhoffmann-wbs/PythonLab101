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

Bisher lief jede Zeile deiner Programme genau einmal. Eine **Schleife** führt dieselben Zeilen immer
wieder aus, damit du sie nicht immer wieder hinschreiben musst. Die erste Art von Schleife ist die
**while-Schleife**: Sie wiederholt sich, solange eine Bedingung wahr ist, zum Beispiel
`while savings < 100:`.

Nach `while` steht eine **Bedingung**, ein Ausdruck, der `True` oder `False` ergibt, etwa ein
Vergleich. Die Zeile endet mit einem Doppelpunkt, und die eingerückten Zeilen darunter bilden den
**Rumpf** der Schleife. Python geht so vor:

1. Die Bedingung prüfen.
2. Ist sie `True`, den ganzen Rumpf einmal ausführen und dann zurück zu Schritt 1.
3. Ist sie `False`, den Rumpf überspringen und mit der ersten Zeile nach der Schleife weitermachen.

Ein Durchlauf durch den Rumpf heißt **Runde** (Programmierende sagen auch **Iteration**). Python
prüft die Bedingung _vor_ jeder Runde. Eine Schleife, deren Bedingung von Anfang an `False` ist,
führt ihren Rumpf also nie aus. Die Python-Referenz beschreibt die Anweisung
hier: <DocLink doc="reference:while" />.

## Schritt für Schritt durch den Speicher

Angenommen, du sparst, indem du jeden Monat den Betrag verdoppelst, beginnend bei 10, bis du
mindestens 100 hast. Das Programm hält zwei Namen: `savings` und `months`, den **Zähler**, der die
Runden zählt. Drück → und achte auf den Pfeil ▶ neben dem Code.

<StepPlayer spec={specs.savings} trace={traces.traces.savings} />

Achte darauf, was sich wiederholt:

- Nach der letzten Zeile des Rumpfs geht das ▶ nicht zur nächsten Zeile des Programms. Es springt
  zurück zur `while`-Zeile, und die Bedingung wird mit dem neuen Wert von `savings` erneut geprüft.
- In jeder Runde werden `savings` und `months` neu gebunden, wie zuvor: Jeder Name wandert zu einem
  neuen Wert. Die Schleife selbst hat kein eigenes Gedächtnis; die Runden hängen nur über die Namen
  zusammen.
- Nach vier Runden zeigt `savings` auf `160`. Die Prüfung `160 < 100` ist `False`, also springt das ▶
  _hinter_ den Rumpf zur letzten Zeile, die einmal ausgibt.

<Predict code={examples.predict} output={'3\n2\n1\nGo!\n'}>

Der Zähler `n` zählt abwärts. Wie oft läuft der Rumpf, und was gibt das Programm aus?

</Predict>

## Eine Schleife im Programm

Hier steht dasselbe Programm im Panel. Die Schleife gibt pro Runde eine Zeile aus, das letzte `print`
nach der Schleife läuft einmal.

<PythonPanel code={examples.savings} />

Die Ausgabe hat vier `Month`-Zeilen, von `Month 1 -> 20` bis `Month 4 -> 160`, danach
`Reached 160 after 4 months`.

<TryThis>

- Ändere den Start auf `savings = 200` und führe das Programm erneut aus. Die Bedingung ist sofort
  `False`, der Rumpf läuft nie, und das Programm gibt nur `Reached 200 after 0 months` aus.
- Ändere `100` auf `1000`. Bis `1280` dauert es 7 Monate.
- Drück in der Schritt-Ansicht oben auf **Code bearbeiten**, ändere `savings * 2` in `savings * 3`
  und drück auf **Schritt für Schritt**. Wie viele Runden bleiben übrig?

</TryThis>

## Typische Fehler

- **Die Bedingung wird nie falsch.** Verändert nichts im Rumpf, worauf die Bedingung schaut, ist die
  Schleife **endlos**. Im Panel unten bleibt `count` bei `1`, also bleibt `count < 3` für immer
  `True`. Drück auf **Im Browser ausführen**: Nach 5 Sekunden stoppt das Panel das Programm und zeigt, dass es
  zu lange lief. Abhilfe ist eine Zeile im Rumpf, die den Zähler weiterbewegt, etwa
  `count = count + 1`.
- **Um eins daneben.** Mit `n >= 0` statt `n > 0` läuft der Countdown oben eine Runde länger und gibt
  auch `0` aus. Läuft eine Schleife eine Runde zu viel oder zu wenig, schau zuerst auf `<` gegen
  `<=`.

<PythonPanel code={examples.endless} />

**Merke:** `while Bedingung:` prüft die Bedingung vor jeder Runde und führt den eingerückten Rumpf
aus, solange sie `True` ist. Verändere im Rumpf etwas, meist einen Zähler, damit die Bedingung
`False` werden kann; sonst endet die Schleife nie.
