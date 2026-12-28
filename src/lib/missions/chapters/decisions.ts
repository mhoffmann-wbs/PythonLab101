// Chapter 2 missions: Decisions.
import type { Mission } from '../types.ts';

const ticketPrice: Mission = {
	id: 'decisions-ticket-price',
	chapter: 'decisions',
	kind: 'io',
	title: { en: 'Pool tickets', de: 'Eintritt ins Schwimmbad' },
	task: {
		en: `The pool charges by age: children under 6 swim for free, anyone from 6 to 17 pays 3 euros, adults (18 and over) pay 6 euros. Read an age as a whole number and print the price, like this for \`12\`:

\`\`\`
Ticket: 3 euros
\`\`\`

For a child under 6 the line is \`Ticket: free\`.`,
		de: `Das Schwimmbad verlangt je nach Alter: Kinder unter 6 schwimmen umsonst, wer 6 bis 17 ist, zahlt 3 Euro, Erwachsene (ab 18) zahlen 6 Euro. Lies ein Alter als ganze Zahl ein und gib den Preis aus, etwa so für \`12\`:

\`\`\`
Ticket: 3 euros
\`\`\`

Für ein Kind unter 6 lautet die Zeile \`Ticket: free\`.`
	},
	starter: String.raw`age = int(input("Age: "))
if age < 6:
    print("Ticket: free")
`,
	solution: String.raw`age = int(input("Age: "))
if age < 6:
    print("Ticket: free")
elif age < 18:
    print("Ticket: 3 euros")
else:
    print("Ticket: 6 euros")
`,
	hints: [
		{
			en: 'Three prices, so three branches: `if`, `elif`, `else`. Python tries them from top to bottom and runs only the first one whose condition is true.',
			de: 'Drei Preise, also drei Zweige: `if`, `elif`, `else`. Python probiert sie von oben nach unten und führt nur den ersten aus, dessen Bedingung wahr ist.'
		},
		{
			en: 'Once `age < 6` was false, the `elif` already knows the age is at least 6, so `elif age < 18:` is enough.',
			de: 'Wenn `age < 6` falsch war, weiß das `elif` schon, dass das Alter mindestens 6 ist, also reicht `elif age < 18:`.'
		},
		{
			en: 'Check the edges: 6 and 18 are the ages where the price changes. `age < 18` is true for 17 and false for 18.',
			de: 'Prüf die Grenzen: 6 und 18 sind die Alter, bei denen sich der Preis ändert. `age < 18` ist für 17 wahr und für 18 falsch.'
		}
	],
	success: {
		en: 'The order of the branches does the work: each `elif` only runs when every condition above it was false.',
		de: 'Die Reihenfolge der Zweige erledigt die Arbeit: Jedes `elif` läuft nur, wenn alle Bedingungen darüber falsch waren.'
	},
	cases: [
		{ stdin: '12\n', stdout: 'Ticket: 3 euros\n' },
		{ stdin: '3\n', stdout: 'Ticket: free\n' },
		{ stdin: '6\n', stdout: 'Ticket: 3 euros\n' },
		{ stdin: '17\n', stdout: 'Ticket: 3 euros\n' },
		{ stdin: '18\n', stdout: 'Ticket: 6 euros\n' },
		{ stdin: '70\n', stdout: 'Ticket: 6 euros\n' }
	]
};

const leapYear: Mission = {
	id: 'decisions-leap-year',
	chapter: 'decisions',
	kind: 'io',
	title: { en: 'Leap year', de: 'Schaltjahr' },
	task: {
		en: `A year is a leap year when it can be divided by 4, except for years that can be divided by 100. Those are leap years only when they can also be divided by 400. So 2024 and 2000 are leap years, but 1900 and 2023 are not.

Read a year and print one of these two lines:

\`\`\`
2024 is a leap year
1900 is not a leap year
\`\`\``,
		de: `Ein Jahr ist ein Schaltjahr, wenn es durch 4 teilbar ist, außer es ist durch 100 teilbar. Solche Jahre sind nur dann Schaltjahre, wenn sie auch durch 400 teilbar sind. 2024 und 2000 sind also Schaltjahre, 1900 und 2023 nicht.

Lies ein Jahr ein und gib eine dieser beiden Zeilen aus:

\`\`\`
2024 is a leap year
1900 is not a leap year
\`\`\``
	},
	starter: String.raw`year = int(input("Year: "))
if year % 4 == 0:
    print(year, "is a leap year")
else:
    print(year, "is not a leap year")
`,
	solution: String.raw`year = int(input("Year: "))
if year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):
    print(year, "is a leap year")
else:
    print(year, "is not a leap year")
`,
	hints: [
		{
			en: '"Can be divided by 4" means the remainder is 0: `year % 4 == 0`. The starter gets 1900 wrong.',
			de: '„Durch 4 teilbar“ heißt: Der Rest ist 0, also `year % 4 == 0`. Das Startprogramm liegt bei 1900 falsch.'
		},
		{
			en: 'A year divisible by 4 is a leap year if it is not divisible by 100, or if it is divisible by 400.',
			de: 'Ein durch 4 teilbares Jahr ist ein Schaltjahr, wenn es nicht durch 100 teilbar ist oder wenn es durch 400 teilbar ist.'
		},
		{
			en: '`year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)`: the brackets make the `or` count first.',
			de: '`year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)`: Die Klammern sorgen dafür, dass das `or` zuerst zählt.'
		}
	],
	success: {
		en: 'One compound condition holds the whole rule. Nested `if` statements would work too; the brackets around the `or` matter, because `and` binds more tightly than `or`.',
		de: 'Eine zusammengesetzte Bedingung enthält die ganze Regel. Verschachtelte `if`-Anweisungen gingen auch; die Klammern um das `or` sind wichtig, weil `and` stärker bindet als `or`.'
	},
	cases: [
		{ stdin: '2024\n', stdout: '2024 is a leap year\n' },
		{ stdin: '2023\n', stdout: '2023 is not a leap year\n' },
		{ stdin: '1900\n', stdout: '1900 is not a leap year\n' },
		{ stdin: '2000\n', stdout: '2000 is a leap year\n' },
		{ stdin: '2100\n', stdout: '2100 is not a leap year\n' }
	]
};

export default [ticketPrice, leapYear];
