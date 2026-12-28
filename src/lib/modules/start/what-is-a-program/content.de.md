<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Denk an ein Rezept: „Wasser kochen, Teebeutel hineinlegen, drei Minuten warten.“ Jede Zeile sagt eine
kleine Sache, die zu tun ist, und du arbeitest die Zeilen der Reihe nach ab. Ein **Programm** ist
dasselbe für einen Computer: eine Liste von **Anweisungen**, die der Computer nacheinander ausführt.

Ein Computer ist schnell und wird nie müde, aber er hat keinen gesunden Menschenverstand. Er tut
genau das, was in den Anweisungen steht, nicht mehr und nicht weniger. Steht im Rezept „Salz
dazugeben“, weißt du ungefähr, wie viel. Ein Computer braucht die genaue Menge. Deshalb müssen
Anweisungen für einen Computer **präzise** sein: eine Bedeutung, kein Spielraum zum Raten.

## Eingabe, Verarbeitung, Ausgabe

Die meisten Programme, ob klein oder groß, tun drei Dinge:

1. Sie nehmen **Eingaben** entgegen: die Daten, mit denen sie anfangen, etwa Zahlen, Text, einen
   Klick oder eine Datei.
2. Sie **verarbeiten** sie: Sie rechnen, vergleichen oder ordnen die Daten um.
3. Sie erzeugen eine **Ausgabe**: etwas, das du sehen oder weiterverwenden kannst, zum Beispiel Text
   auf dem Bildschirm.

Ein Taschenrechner ist ein kleines Beispiel. Die Tasten, die du drückst, sind die Eingabe, das
Rechnen ist die Verarbeitung, und die Zahl im Display ist die Ausgabe.

## Python und Quellcode

Computer verstehen kein Deutsch. Anweisungen müssen in einer **Programmiersprache** geschrieben
werden, einer Sprache mit strengen Regeln, die darauf ausgelegt ist, exakt zu sein. In diesem Kurs
benutzt du **Python**, eine der am weitesten verbreiteten Programmiersprachen. Ihre Anweisungen sind
kurz und lesen sich ein wenig wie Englisch.

Der Text eines Programms heißt **Quellcode**, kurz **Code**. Hier ist ein kleines Python-Programm.
Die Kommentare (Zeilen mit `#`) sagen, was Eingabe, Verarbeitung und Ausgabe ist; seine zwei
Anweisungen nutzen <DocLink doc="print" />:

<PythonPanel code={examples.time} />

Klick auf **Im Browser ausführen**. Ein Programm **auszuführen** heißt, dass der Computer seine
Anweisungen abarbeitet, von der ersten Zeile bis zur letzten. Hier entstehen zwei Zeilen Ausgabe:
`Minutes in a week: 10080` und `Seconds in a day: 86400`. Das Multiplizieren hat der Computer
übernommen; du musstest nur genau sagen, was gerechnet werden soll. Python schreibt die
Multiplikation als `*`.

<Predict code={examples.predict} output={'5 + 5 = 10\n5 + 5\n'}>

In beiden Zeilen steht `5 + 5`. Was gibt dieses Programm aus?

</Predict>

Der Computer tut, was du geschrieben hast, nicht, was du gemeint hast. Text in Anführungszeichen wird
so ausgegeben, wie er ist; eine Rechnung außerhalb von Anführungszeichen wird zuerst ausgerechnet.

<TryThis>

- Ändere `7` in `14` und führe das Programm aus. Wie viele Minuten haben zwei Wochen?
- Füg eine dritte Anweisung hinzu, die ausgibt, wie viele Stunden eine Woche hat. Womit multiplizierst
  du?

</TryThis>

## Häufige Fehler

- **Erwarten, dass der Computer errät, was du meinst.** Python ist streng bei Schreibweise und
  Großbuchstaben: `Print("Hi")` ist nicht `print("Hi")`. Python bricht mit `NameError: name 'Print'
is not defined. Did you mean: 'print'?` ab. Der Vorschlag hilft, aber die Korrektur machst du.
- **Die Reihenfolge durcheinanderbringen.** Anweisungen laufen von oben nach unten. Eine Zeile kann nur
  nutzen, was eine frühere Zeile schon getan hat.

**Merke:** Ein Programm ist eine Liste präziser Anweisungen, die der Computer der Reihe nach ausführt.
Die meisten nehmen Eingaben entgegen, verarbeiten sie und geben etwas aus. Python ist die Sprache, in
der wir sie schreiben, und der Text ist der Quellcode.
