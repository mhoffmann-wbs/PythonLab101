// Chapter 1 missions: Values & variables.
import type { Mission } from '../types.ts';

const nextBirthday: Mission = {
	id: 'values-next-birthday',
	chapter: 'values',
	kind: 'io',
	title: { en: 'Next birthday', de: 'Nächster Geburtstag' },
	task: {
		en: `Ask for a name, then for an age in years. Print a greeting and the age after the next birthday, like this (here someone typed \`Ada\` and \`36\`):

\`\`\`
Hello, Ada!
Next year you will be 37.
\`\`\``,
		de: `Frag nach einem Namen und dann nach einem Alter in Jahren. Gib einen Gruß und das Alter nach dem nächsten Geburtstag aus, etwa so (hier wurden \`Ada\` und \`36\` eingetippt):

\`\`\`
Hello, Ada!
Next year you will be 37.
\`\`\``
	},
	starter: String.raw`name = input("Your name: ")
age = input("Your age: ")
`,
	solution: String.raw`name = input("Your name: ")
age = int(input("Your age: "))
print("Hello, " + name + "!")
print("Next year you will be " + str(age + 1) + ".")
`,
	hints: [
		{
			en: '`input()` always gives back text (a `str`), even when someone types digits. `"36" + 1` is a `TypeError`.',
			de: '`input()` liefert immer Text (einen `str`), auch wenn jemand Ziffern eintippt. `"36" + 1` ist ein `TypeError`.'
		},
		{
			en: 'Turn the age into a number with `int(...)` before you add 1. To glue the number into a sentence, turn it back into text with `str(...)`.',
			de: 'Mach das Alter mit `int(...)` zu einer Zahl, bevor du 1 addierst. Um die Zahl in einen Satz zu kleben, mach sie mit `str(...)` wieder zu Text.'
		},
		{
			en: '`age = int(input(...))`, then `print("Hello, " + name + "!")` and `print("Next year you will be " + str(age + 1) + ".")`.',
			de: '`age = int(input(...))`, dann `print("Hello, " + name + "!")` und `print("Next year you will be " + str(age + 1) + ".")`.'
		}
	],
	success: {
		en: 'Text in, text out: `int()` turned the typed digits into a number you can count with, and `str()` turned the result back into text for the sentence.',
		de: 'Text rein, Text raus: `int()` hat die getippten Ziffern zu einer Zahl gemacht, mit der du rechnen kannst, und `str()` das Ergebnis wieder zu Text für den Satz.'
	},
	cases: [
		{ stdin: 'Ada\n36\n', stdout: 'Hello, Ada!\nNext year you will be 37.\n' },
		{ stdin: 'Bo\n9\n', stdout: 'Hello, Bo!\nNext year you will be 10.\n' },
		{ stdin: 'Chris\n0\n', stdout: 'Hello, Chris!\nNext year you will be 1.\n' }
	]
};

const hoursAndMinutes: Mission = {
	id: 'values-hours-and-minutes',
	chapter: 'values',
	kind: 'io',
	title: { en: 'Hours and minutes', de: 'Stunden und Minuten' },
	task: {
		en: `A film lasts a number of minutes, typed in as a whole number. Print it in hours and minutes, like this for \`125\`:

\`\`\`
125 minutes = 2 h 5 min
\`\`\`

The output always has both parts, even when one of them is 0.`,
		de: `Ein Film dauert eine Anzahl Minuten, eingetippt als ganze Zahl. Gib sie in Stunden und Minuten aus, etwa so für \`125\`:

\`\`\`
125 minutes = 2 h 5 min
\`\`\`

Die Ausgabe hat immer beide Teile, auch wenn einer davon 0 ist.`
	},
	starter: String.raw`minutes = int(input("Minutes: "))
`,
	solution: String.raw`minutes = int(input("Minutes: "))
hours = minutes // 60
rest = minutes % 60
print(minutes, "minutes =", hours, "h", rest, "min")
`,
	hints: [
		{
			en: 'An hour has 60 minutes. You need two whole numbers: how many full hours fit in, and how many minutes are left over.',
			de: 'Eine Stunde hat 60 Minuten. Du brauchst zwei ganze Zahlen: wie viele volle Stunden hineinpassen und wie viele Minuten übrig bleiben.'
		},
		{
			en: '`//` divides and drops the remainder (`125 // 60` is `2`); `%` gives just the remainder (`125 % 60` is `5`).',
			de: '`//` teilt und lässt den Rest weg (`125 // 60` ist `2`); `%` liefert nur den Rest (`125 % 60` ist `5`).'
		},
		{
			en: '`print` puts a space between its arguments: `print(minutes, "minutes =", hours, "h", rest, "min")`.',
			de: '`print` setzt ein Leerzeichen zwischen seine Argumente: `print(minutes, "minutes =", hours, "h", rest, "min")`.'
		}
	],
	success: {
		en: '`//` and `%` belong together: `hours * 60 + rest` always gives back the minutes you started with.',
		de: '`//` und `%` gehören zusammen: `hours * 60 + rest` ergibt immer wieder die Minuten vom Anfang.'
	},
	cases: [
		{ stdin: '125\n', stdout: '125 minutes = 2 h 5 min\n' },
		{ stdin: '59\n', stdout: '59 minutes = 0 h 59 min\n' },
		{ stdin: '180\n', stdout: '180 minutes = 3 h 0 min\n' },
		{ stdin: '0\n', stdout: '0 minutes = 0 h 0 min\n' }
	]
};

const splitTheBill: Mission = {
	id: 'values-split-the-bill',
	chapter: 'values',
	kind: 'io',
	title: { en: 'Split the bill', de: 'Rechnung teilen' },
	task: {
		en: `A group shares a restaurant bill equally. Ask for the bill (a number with decimals) and the number of people (a whole number). Print each person's share, rounded to two digits after the point, like this for \`100\` and \`3\`:

\`\`\`
Each of 3 pays 33.33
\`\`\`

A share such as \`12.5\` is printed as it is, without a trailing zero.`,
		de: `Eine Gruppe teilt eine Restaurantrechnung gleichmäßig. Frag nach dem Betrag (eine Zahl mit Nachkommastellen) und nach der Zahl der Personen (eine ganze Zahl). Gib den Anteil jeder Person aus, gerundet auf zwei Nachkommastellen, etwa so für \`100\` und \`3\`:

\`\`\`
Each of 3 pays 33.33
\`\`\`

Ein Anteil wie \`12.5\` wird so ausgegeben, wie er ist, ohne Null am Ende.`
	},
	starter: String.raw`bill = float(input("Bill: "))
people = int(input("People: "))
`,
	solution: String.raw`bill = float(input("Bill: "))
people = int(input("People: "))
share = round(bill / people, 2)
print("Each of", people, "pays", share)
`,
	hints: [
		{
			en: 'Each share is the bill divided by the number of people: `bill / people`. For `100` and `3` that is `33.333333333333336`.',
			de: 'Jeder Anteil ist der Betrag geteilt durch die Zahl der Personen: `bill / people`. Für `100` und `3` ist das `33.333333333333336`.'
		},
		{
			en: '`round(x, 2)` rounds `x` to two digits after the point: `round(33.333333333333336, 2)` is `33.33`.',
			de: '`round(x, 2)` rundet `x` auf zwei Nachkommastellen: `round(33.333333333333336, 2)` ist `33.33`.'
		},
		{
			en: '`share = round(bill / people, 2)`, then `print("Each of", people, "pays", share)`.',
			de: '`share = round(bill / people, 2)`, dann `print("Each of", people, "pays", share)`.'
		}
	],
	success: {
		en: '`round(x, 2)` keeps two digits after the point. The rounded shares need not add up to the bill exactly: three times `33.33` is a cent short of `100`.',
		de: '`round(x, 2)` behält zwei Nachkommastellen. Die gerundeten Anteile ergeben nicht unbedingt genau den Betrag: Dreimal `33.33` ist einen Cent weniger als `100`.'
	},
	cases: [
		{ stdin: '100\n3\n', stdout: 'Each of 3 pays 33.33\n' },
		{ stdin: '50\n4\n', stdout: 'Each of 4 pays 12.5\n' },
		{ stdin: '95.5\n3\n', stdout: 'Each of 3 pays 31.83\n' },
		{ stdin: '20\n3\n', stdout: 'Each of 3 pays 6.67\n' }
	]
};

export default [nextBirthday, hoursAndMinutes, splitTheBill];
