// Chapter 7 missions: Functions.
import type { Mission } from '../types.ts';

const fahrenheit: Mission = {
	id: 'functions-fahrenheit',
	chapter: 'functions',
	kind: 'function',
	title: { en: 'Celsius to Fahrenheit', de: 'Celsius in Fahrenheit' },
	task: {
		en: `Write a function \`fahrenheit(celsius)\` that **returns** the temperature in degrees Fahrenheit: multiply by 9, divide by 5, add 32. It doesn't print anything.

\`\`\`
fahrenheit(100)  # 212.0
fahrenheit(0)    # 32.0
\`\`\`

The checks call your function with a few temperatures and compare what it returns.`,
		de: `Schreib eine Funktion \`fahrenheit(celsius)\`, die die Temperatur in Grad Fahrenheit **zurückgibt**: mal 9, geteilt durch 5, plus 32. Sie gibt nichts aus.

\`\`\`
fahrenheit(100)  # 212.0
fahrenheit(0)    # 32.0
\`\`\`

Zum Prüfen wird deine Funktion mit einigen Temperaturen aufgerufen und verglichen, was sie zurückgibt.`
	},
	starter: String.raw`def fahrenheit(celsius):
    print(celsius * 9 / 5 + 32)
`,
	solution: String.raw`def fahrenheit(celsius):
    return celsius * 9 / 5 + 32
`,
	hints: [
		{
			en: 'The starter prints the result and then returns nothing, so a call gives `None`. A caller can only use a value that comes back with `return`.',
			de: 'Das Startprogramm gibt das Ergebnis aus und gibt dann nichts zurück, ein Aufruf liefert also `None`. Wer die Funktion aufruft, kann nur einen Wert verwenden, der mit `return` zurückkommt.'
		},
		{
			en: 'Replace `print(...)` with `return ...`. `/` always gives a float, which is why the results end in `.0`.',
			de: 'Ersetze `print(...)` durch `return ...`. `/` liefert immer einen Float, deshalb enden die Ergebnisse auf `.0`.'
		}
	],
	success: {
		en: 'A returned value can be stored, compared or passed on: `fahrenheit(20) > 60` works now, which it couldn’t with `print`.',
		de: 'Einen zurückgegebenen Wert kann man speichern, vergleichen oder weitergeben: `fahrenheit(20) > 60` funktioniert jetzt, mit `print` ging das nicht.'
	},
	checks: [
		{ call: 'fahrenheit(100)', expect: '212.0' },
		{ call: 'fahrenheit(0)', expect: '32.0' },
		{ call: 'fahrenheit(-40)', expect: '-40.0' },
		{ call: 'fahrenheit(25)', expect: '77.0' }
	]
};

const greet: Mission = {
	id: 'functions-greet',
	chapter: 'functions',
	kind: 'function',
	title: { en: 'A greeting with a default', de: 'Ein Gruß mit Standardwert' },
	task: {
		en: `Write a function \`greet(name, greeting="Hello")\` that returns a greeting as a string. The second parameter has a default value, so a call may leave it out:

\`\`\`
greet("Ada")                        # 'Hello, Ada!'
greet("Bo", "Good morning")         # 'Good morning, Bo!'
greet(greeting="Hi", name="Chris")  # 'Hi, Chris!'
\`\`\``,
		de: `Schreib eine Funktion \`greet(name, greeting="Hello")\`, die einen Gruß als String zurückgibt. Der zweite Parameter hat einen Standardwert, ein Aufruf darf ihn also weglassen:

\`\`\`
greet("Ada")                        # 'Hello, Ada!'
greet("Bo", "Good morning")         # 'Good morning, Bo!'
greet(greeting="Hi", name="Chris")  # 'Hi, Chris!'
\`\`\``
	},
	starter: String.raw`def greet(name):
    return "Hello, " + name + "!"
`,
	solution: String.raw`def greet(name, greeting="Hello"):
    return greeting + ", " + name + "!"
`,
	hints: [
		{
			en: 'A default value goes into the `def` line: `def greet(name, greeting="Hello"):`.',
			de: 'Ein Standardwert steht in der `def`-Zeile: `def greet(name, greeting="Hello"):`.'
		},
		{
			en: 'Inside the function, use the parameter instead of the fixed text: `greeting + ", " + name + "!"`.',
			de: 'Verwende in der Funktion den Parameter statt des festen Texts: `greeting + ", " + name + "!"`.'
		}
	],
	success: {
		en: 'With keyword arguments the order of the call doesn’t matter: Python matches `greeting="Hi"` to the parameter by its name.',
		de: 'Mit Schlüsselwortargumenten ist die Reihenfolge im Aufruf egal: Python ordnet `greeting="Hi"` dem Parameter über seinen Namen zu.'
	},
	checks: [
		{ call: 'greet("Ada")', expect: "'Hello, Ada!'" },
		{ call: 'greet("Bo", "Good morning")', expect: "'Good morning, Bo!'" },
		{ call: 'greet(greeting="Hi", name="Chris")', expect: "'Hi, Chris!'" }
	]
};

const digitSum: Mission = {
	id: 'functions-digit-sum',
	chapter: 'functions',
	kind: 'function',
	title: { en: 'Digit sum', de: 'Quersumme' },
	task: {
		en: `Write a function \`digit_sum(n)\` that returns the sum of the digits of a whole number \`n\` (0 or more):

\`\`\`
digit_sum(1234)  # 10
digit_sum(7)     # 7
digit_sum(0)     # 0
\`\`\`

Try it with recursion: the digit sum of 1234 is the last digit, 4, plus the digit sum of 123.`,
		de: `Schreib eine Funktion \`digit_sum(n)\`, die die Quersumme einer ganzen Zahl \`n\` (0 oder größer) zurückgibt, also die Summe ihrer Ziffern:

\`\`\`
digit_sum(1234)  # 10
digit_sum(7)     # 7
digit_sum(0)     # 0
\`\`\`

Versuch es mit Rekursion: Die Quersumme von 1234 ist die letzte Ziffer, 4, plus die Quersumme von 123.`
	},
	starter: String.raw`def digit_sum(n):
    return n % 10
`,
	solution: String.raw`def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)
`,
	hints: [
		{
			en: '`n % 10` is the last digit (`1234 % 10` is `4`), and `n // 10` is the number without it (`1234 // 10` is `123`).',
			de: '`n % 10` ist die letzte Ziffer (`1234 % 10` ist `4`), und `n // 10` ist die Zahl ohne sie (`1234 // 10` ist `123`).'
		},
		{
			en: 'Every recursion needs a base case that answers without calling itself: a number below 10 is its own digit sum.',
			de: 'Jede Rekursion braucht einen Basisfall, der ohne Selbstaufruf antwortet: Eine Zahl unter 10 ist ihre eigene Quersumme.'
		},
		{
			en: '`if n < 10: return n`, otherwise `return n % 10 + digit_sum(n // 10)`.',
			de: '`if n < 10: return n`, sonst `return n % 10 + digit_sum(n // 10)`.'
		}
	],
	success: {
		en: 'Each call works on a number with one digit less, so the calls stack up until the base case, then the sums come back down. A `while` loop does the same job.',
		de: 'Jeder Aufruf arbeitet mit einer Zahl, die eine Ziffer weniger hat, also stapeln sich die Aufrufe bis zum Basisfall, dann kommen die Summen zurück. Eine `while`-Schleife erledigt dieselbe Arbeit.'
	},
	checks: [
		{ call: 'digit_sum(1234)', expect: '10' },
		{ call: 'digit_sum(7)', expect: '7' },
		{ call: 'digit_sum(0)', expect: '0' },
		{ call: 'digit_sum(99999)', expect: '45' },
		{ call: 'digit_sum(1000)', expect: '1' }
	]
};

export default [fahrenheit, greet, digitSum];
