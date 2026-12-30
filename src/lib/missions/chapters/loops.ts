// Chapter 3 missions: Loops.
import type { Mission } from '../types.ts';

const countdown: Mission = {
	id: 'loops-countdown',
	chapter: 'loops',
	kind: 'io',
	title: { en: 'Countdown', de: 'Countdown' },
	task: {
		en: `Read a whole number and count down from it to 1, one number per line. Then print \`Liftoff!\`. For \`3\`:

\`\`\`
3
2
1
Liftoff!
\`\`\`

For \`0\` only \`Liftoff!\` is printed.`,
		de: `Lies eine ganze Zahl ein und zähl von ihr bis 1 herunter, eine Zahl pro Zeile. Gib dann \`Liftoff!\` aus. Für \`3\`:

\`\`\`
3
2
1
Liftoff!
\`\`\`

Für \`0\` wird nur \`Liftoff!\` ausgegeben.`
	},
	starter: String.raw`n = int(input("Start at: "))
print("Liftoff!")
`,
	solution: String.raw`n = int(input("Start at: "))
while n > 0:
    print(n)
    n = n - 1
print("Liftoff!")
`,
	hints: [
		{
			en: 'A `while` loop repeats its body as long as its condition is true. Which condition is true for 3, 2 and 1, but not for 0?',
			de: 'Eine `while`-Schleife wiederholt ihren Rumpf, solange ihre Bedingung wahr ist. Welche Bedingung ist für 3, 2 und 1 wahr, aber nicht für 0?'
		},
		{
			en: 'Inside the loop, print `n` and then make it one smaller: `n = n - 1`. Without that line the loop never ends.',
			de: 'Gib in der Schleife `n` aus und mach es dann um eins kleiner: `n = n - 1`. Ohne diese Zeile endet die Schleife nie.'
		},
		{
			en: '`print("Liftoff!")` is not indented, so it runs once, after the loop. `for n in range(n, 0, -1):` works as well.',
			de: '`print("Liftoff!")` ist nicht eingerückt und läuft deshalb einmal, nach der Schleife. `for n in range(n, 0, -1):` geht auch.'
		}
	],
	success: {
		en: 'The condition is checked before every pass, so for 0 the body never runs at all and only `Liftoff!` appears.',
		de: 'Die Bedingung wird vor jedem Durchlauf geprüft, deshalb läuft der Rumpf für 0 kein einziges Mal und nur `Liftoff!` erscheint.'
	},
	cases: [
		{ stdin: '3\n', stdout: '3\n2\n1\nLiftoff!\n' },
		{ stdin: '0\n', stdout: 'Liftoff!\n' },
		{ stdin: '1\n', stdout: '1\nLiftoff!\n' },
		{ stdin: '10\n', stdout: '10\n9\n8\n7\n6\n5\n4\n3\n2\n1\nLiftoff!\n' }
	]
};

const stepCounter: Mission = {
	id: 'loops-step-counter',
	chapter: 'loops',
	kind: 'io',
	title: { en: 'Steps of the week', de: 'Schritte der Woche' },
	task: {
		en: `Someone types the steps they walked, one day per line, as whole numbers. The list ends with the line \`done\`. Print the number of days and the total, like this for \`4000\`, \`6500\`, \`3000\`, \`done\`:

\`\`\`
Days: 3
Steps: 13500
\`\`\`

If the first line is already \`done\`, both numbers are 0.`,
		de: `Jemand tippt die gelaufenen Schritte ein, einen Tag pro Zeile, als ganze Zahlen. Die Liste endet mit der Zeile \`done\`. Gib die Anzahl der Tage und die Summe aus, etwa so für \`4000\`, \`6500\`, \`3000\`, \`done\`:

\`\`\`
Days: 3
Steps: 13500
\`\`\`

Ist schon die erste Zeile \`done\`, sind beide Zahlen 0.`
	},
	starter: String.raw`total = 0
days = 0
# read lines until the line is "done"

print("Days:", days)
print("Steps:", total)
`,
	solution: String.raw`total = 0
days = 0
line = input("Steps: ")
while line != "done":
    total = total + int(line)
    days = days + 1
    line = input("Steps: ")
print("Days:", days)
print("Steps:", total)
`,
	hints: [
		{
			en: 'Read the first line before the loop, and the next line at the end of each pass. The loop runs while the line is not `"done"`.',
			de: 'Lies die erste Zeile vor der Schleife und die nächste am Ende jedes Durchlaufs. Die Schleife läuft, solange die Zeile nicht `"done"` ist.'
		},
		{
			en: 'Two accumulators: `total` grows by `int(line)`, `days` grows by 1. Convert with `int(...)` only inside the loop, because `int("done")` is an error.',
			de: 'Zwei Sammelvariablen: `total` wächst um `int(line)`, `days` um 1. Wandle erst in der Schleife mit `int(...)` um, denn `int("done")` ist ein Fehler.'
		},
		{
			en: '`line = input()`, then `while line != "done":` with `total = total + int(line)`, `days = days + 1` and `line = input()` inside.',
			de: '`line = input()`, dann `while line != "done":` mit `total = total + int(line)`, `days = days + 1` und `line = input()` darin.'
		}
	],
	success: {
		en: 'This is the pattern for input of unknown length: read once before the loop, check, use the line, read the next one. A `while True:` loop with `break` does the same.',
		de: 'Das ist das Muster für Eingaben unbekannter Länge: einmal vor der Schleife lesen, prüfen, die Zeile verwenden, die nächste lesen. Eine `while True:`-Schleife mit `break` tut dasselbe.'
	},
	cases: [
		{ stdin: '4000\n6500\n3000\ndone\n', stdout: 'Days: 3\nSteps: 13500\n' },
		{ stdin: 'done\n', stdout: 'Days: 0\nSteps: 0\n' },
		{ stdin: '12000\ndone\n', stdout: 'Days: 1\nSteps: 12000\n' },
		{
			stdin: '5000\n0\n7500\n8000\n2500\ndone\n',
			stdout: 'Days: 5\nSteps: 23000\n'
		}
	]
};

const smallestDivisor: Mission = {
	id: 'loops-smallest-divisor',
	chapter: 'loops',
	kind: 'io',
	title: { en: 'Prime or not', de: 'Primzahl oder nicht' },
	task: {
		en: `A whole number greater than 1 is a prime number when no number between 2 and itself (not counting itself) divides it. Read such a number. If it has a divisor, print the smallest one; otherwise say that it is prime:

\`\`\`
15 is divisible by 3
13 is prime
\`\`\``,
		de: `Eine ganze Zahl größer als 1 ist eine Primzahl, wenn keine Zahl zwischen 2 und ihr selbst (sie selbst nicht mitgezählt) sie teilt. Lies eine solche Zahl ein. Hat sie einen Teiler, gib den kleinsten aus, sonst sag, dass sie eine Primzahl ist:

\`\`\`
15 is divisible by 3
13 is prime
\`\`\``
	},
	starter: String.raw`n = int(input("Number: "))
for d in range(2, n):
    if n % d == 0:
        print(n, "is divisible by", d)
`,
	solution: String.raw`n = int(input("Number: "))
for d in range(2, n):
    if n % d == 0:
        print(n, "is divisible by", d)
        break
else:
    print(n, "is prime")
`,
	hints: [
		{
			en: 'The starter prints every divisor of 12, not just the smallest. The first one found is the smallest, so the loop can stop right there.',
			de: 'Das Startprogramm gibt jeden Teiler von 12 aus, nicht nur den kleinsten. Der erste gefundene ist der kleinste, die Schleife kann also genau dort aufhören.'
		},
		{
			en: '`break` ends the loop at once. For "prime" you need code that runs only when the loop finished without a `break`.',
			de: '`break` beendet die Schleife sofort. Für „prime“ brauchst du Code, der nur läuft, wenn die Schleife ohne `break` zu Ende gelaufen ist.'
		},
		{
			en: 'That is what a loop’s `else` does: put `else:` at the same indentation as `for`, with `print(n, "is prime")` inside.',
			de: 'Genau das macht das `else` einer Schleife: Setz `else:` auf dieselbe Einrückung wie `for`, mit `print(n, "is prime")` darin.'
		}
	],
	success: {
		en: '`break` plus the loop’s `else` answer "did the search find something?" without an extra variable. For 2 the range is empty, so the `else` runs right away.',
		de: '`break` und das `else` der Schleife beantworten „hat die Suche etwas gefunden?“ ohne zusätzliche Variable. Für 2 ist der Bereich leer, deshalb läuft das `else` sofort.'
	},
	cases: [
		{ stdin: '15\n', stdout: '15 is divisible by 3\n' },
		{ stdin: '13\n', stdout: '13 is prime\n' },
		{ stdin: '12\n', stdout: '12 is divisible by 2\n' },
		{ stdin: '2\n', stdout: '2 is prime\n' },
		{ stdin: '91\n', stdout: '91 is divisible by 7\n' }
	]
};

const tallyMenu: Mission = {
	id: 'loops-tally-menu',
	chapter: 'loops',
	kind: 'io',
	title: { en: 'Tally counter', de: 'Strichliste' },
	task: {
		en: `A tally counter with a small menu. Read one command per line until the command is \`quit\`:

- \`add\` adds 1 to the count (it starts at 0) and prints nothing,
- \`show\` prints the count, like \`Count: 2\`,
- \`quit\` prints \`Bye\` and ends the program,
- anything else prints \`Unknown command\`.

For \`add\`, \`add\`, \`show\`, \`reset\`, \`quit\` the output is:

\`\`\`
Count: 2
Unknown command
Bye
\`\`\``,
		de: `Ein Zähler mit einem kleinen Menü. Lies einen Befehl pro Zeile, bis der Befehl \`quit\` ist:

- \`add\` zählt 1 dazu (der Zähler beginnt bei 0) und gibt nichts aus,
- \`show\` gibt den Zählerstand aus, etwa \`Count: 2\`,
- \`quit\` gibt \`Bye\` aus und beendet das Programm,
- alles andere gibt \`Unknown command\` aus.

Für \`add\`, \`add\`, \`show\`, \`reset\`, \`quit\` ist die Ausgabe:

\`\`\`
Count: 2
Unknown command
Bye
\`\`\``
	},
	starter: String.raw`count = 0
command = input("Command: ")
`,
	solution: String.raw`count = 0
while True:
    command = input("Command: ")
    if command == "quit":
        break
    elif command == "add":
        count = count + 1
    elif command == "show":
        print("Count:", count)
    else:
        print("Unknown command")
print("Bye")
`,
	hints: [
		{
			en: "You don't know how many commands come. `while True:` repeats for ever; read the command as the first line of the body.",
			de: 'Du weißt nicht, wie viele Befehle kommen. `while True:` wiederholt endlos; lies den Befehl als erste Zeile des Rumpfs.'
		},
		{
			en: 'An `if`/`elif`/`else` chain picks the command. For `quit`, `break` leaves the loop; `print("Bye")` goes after the loop.',
			de: 'Eine `if`/`elif`/`else`-Kette wählt den Befehl. Bei `quit` verlässt `break` die Schleife; `print("Bye")` steht nach der Schleife.'
		},
		{
			en: '`while True:`, then `command = input("Command: ")`, `if command == "quit": break`, `elif command == "add": count = count + 1`, `elif command == "show": print("Count:", count)`, `else: print("Unknown command")`.',
			de: '`while True:`, dann `command = input("Command: ")`, `if command == "quit": break`, `elif command == "add": count = count + 1`, `elif command == "show": print("Count:", count)`, `else: print("Unknown command")`.'
		}
	],
	success: {
		en: 'Read, check, act, repeat: `while True:` with `break` is the usual shape of a menu, because the command can only be checked after it has been read.',
		de: 'Lesen, prüfen, handeln, wiederholen: `while True:` mit `break` ist die übliche Form eines Menüs, weil der Befehl erst geprüft werden kann, wenn er gelesen ist.'
	},
	cases: [
		{ stdin: 'add\nadd\nshow\nreset\nquit\n', stdout: 'Count: 2\nUnknown command\nBye\n' },
		{ stdin: 'quit\n', stdout: 'Bye\n' },
		{ stdin: 'show\nadd\nshow\nquit\n', stdout: 'Count: 0\nCount: 1\nBye\n' },
		{ stdin: 'add\nAdd\nadd\nadd\nshow\nquit\n', stdout: 'Unknown command\nCount: 3\nBye\n' }
	]
};

export default [countdown, stepCounter, tallyMenu, smallestDivisor];
