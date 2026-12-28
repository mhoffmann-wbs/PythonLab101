// Chapter 8 missions: Exceptions.
import type { Mission } from '../types.ts';

const safeDivide: Mission = {
	id: 'errors-safe-divide',
	chapter: 'errors',
	kind: 'function',
	title: { en: 'Safe division', de: 'Sicher teilen' },
	task: {
		en: `Write a function \`safe_divide(a, b)\` that returns \`a / b\`. When \`b\` is 0, it returns \`None\` instead of stopping the program.

\`\`\`
safe_divide(10, 4)  # 2.5
safe_divide(1, 0)   # None
\`\`\``,
		de: `Schreib eine Funktion \`safe_divide(a, b)\`, die \`a / b\` zurückgibt. Ist \`b\` gleich 0, gibt sie stattdessen \`None\` zurück, statt das Programm anzuhalten.

\`\`\`
safe_divide(10, 4)  # 2.5
safe_divide(1, 0)   # None
\`\`\``
	},
	starter: String.raw`def safe_divide(a, b):
    return a / b
`,
	solution: String.raw`def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
`,
	hints: [
		{
			en: 'With `b = 0` the starter raises a `ZeroDivisionError`, and the check stops there.',
			de: 'Mit `b = 0` löst das Startprogramm einen `ZeroDivisionError` aus, und der Test bricht dort ab.'
		},
		{
			en: 'Put the division into a `try` block and name the error you expect in `except ZeroDivisionError:`.',
			de: 'Setz die Division in einen `try`-Block und nenne den erwarteten Fehler in `except ZeroDivisionError:`.'
		},
		{
			en: '`try:` with `return a / b` inside, then `except ZeroDivisionError:` with `return None`.',
			de: '`try:` mit `return a / b` darin, dann `except ZeroDivisionError:` mit `return None`.'
		}
	],
	success: {
		en: 'The function now answers every call, and the caller decides what "no result" means by checking `is None`.',
		de: 'Die Funktion beantwortet jetzt jeden Aufruf, und wer sie aufruft, entscheidet mit `is None`, was „kein Ergebnis“ bedeutet.'
	},
	checks: [
		{ call: 'safe_divide(10, 4)', expect: '2.5' },
		{ call: 'safe_divide(1, 0)', expect: 'None' },
		{ call: 'safe_divide(0, 5)', expect: '0.0' },
		{ call: 'safe_divide(-9, 3)', expect: '-3.0' }
	]
};

const parseAge: Mission = {
	id: 'errors-parse-age',
	chapter: 'errors',
	kind: 'function',
	title: { en: 'A valid age', de: 'Ein gültiges Alter' },
	task: {
		en: `Write a function \`parse_age(text)\` that turns typed text into an age. It returns the whole number when the text is one from 0 to 130, and \`None\` for anything else: text that is not a whole number, or a number outside that range. Spaces around the number are fine.

\`\`\`
parse_age("42")    # 42
parse_age(" 7 ")   # 7
parse_age("abc")   # None
parse_age("200")   # None
\`\`\``,
		de: `Schreib eine Funktion \`parse_age(text)\`, die getippten Text in ein Alter umwandelt. Sie gibt die ganze Zahl zurück, wenn der Text eine von 0 bis 130 ist, und \`None\` für alles andere: Text, der keine ganze Zahl ist, oder eine Zahl außerhalb dieses Bereichs. Leerzeichen um die Zahl sind in Ordnung.

\`\`\`
parse_age("42")    # 42
parse_age(" 7 ")   # 7
parse_age("abc")   # None
parse_age("200")   # None
\`\`\``
	},
	starter: String.raw`def parse_age(text):
    return int(text)
`,
	solution: String.raw`def parse_age(text):
    try:
        age = int(text)
    except ValueError:
        return None
    if 0 <= age <= 130:
        return age
    return None
`,
	hints: [
		{
			en: 'Two things can be wrong: `int(text)` raises a `ValueError` for `abc`, and `200` converts fine but is too large. Each needs its own check.',
			de: 'Zwei Dinge können falsch sein: `int(text)` löst bei `abc` einen `ValueError` aus, und `200` lässt sich umwandeln, ist aber zu groß. Jedes muss eigens geprüft werden.'
		},
		{
			en: 'Catch the `ValueError` around the conversion only, and return `None` there. After the `try` statement, check the range with `if 0 <= age <= 130:`.',
			de: 'Fang den `ValueError` nur um die Umwandlung herum ab und gib dort `None` zurück. Prüf nach der `try`-Anweisung den Bereich mit `if 0 <= age <= 130:`.'
		},
		{
			en: '`try: age = int(text)`, `except ValueError: return None` (each on its own lines), then `if 0 <= age <= 130: return age` and finally `return None`.',
			de: '`try: age = int(text)`, `except ValueError: return None` (jeweils auf eigenen Zeilen), dann `if 0 <= age <= 130: return age` und zum Schluss `return None`.'
		}
	],
	success: {
		en: '`int()` already ignores spaces and accepts `-1`, so the range check matters as much as the `try`: both kinds of bad input end in `None`.',
		de: '`int()` ignoriert schon Leerzeichen und nimmt `-1` an, deshalb ist der Bereichstest so wichtig wie das `try`: Beide Arten schlechter Eingabe enden in `None`.'
	},
	checks: [
		{ call: 'parse_age("42")', expect: '42' },
		{ call: 'parse_age(" 7 ")', expect: '7' },
		{ call: 'parse_age("abc")', expect: 'None' },
		{ call: 'parse_age("200")', expect: 'None' },
		{ call: 'parse_age("-1")', expect: 'None' },
		{ call: 'parse_age("0")', expect: '0' },
		{ call: 'parse_age("4.5")', expect: 'None' }
	]
};

const rating: Mission = {
	id: 'errors-rating',
	chapter: 'errors',
	kind: 'io',
	title: { en: 'Ask until valid', de: 'Fragen, bis es passt' },
	task: {
		en: `Ask for a rating from 1 to 5 until a valid one is typed. For text that is not a whole number print \`Not a number\`, for a number outside 1 to 5 print \`Out of range\`, and ask again. Then print the rating. For \`great\`, \`9\`, \`4\`:

\`\`\`
Not a number
Out of range
Rating: 4
\`\`\``,
		de: `Frag nach einer Bewertung von 1 bis 5, bis eine gültige getippt wird. Gib bei Text, der keine ganze Zahl ist, \`Not a number\` aus, bei einer Zahl außerhalb von 1 bis 5 \`Out of range\`, und frag erneut. Gib dann die Bewertung aus. Für \`great\`, \`9\`, \`4\`:

\`\`\`
Not a number
Out of range
Rating: 4
\`\`\``
	},
	starter: String.raw`stars = int(input("Rating (1-5): "))
print("Rating:", stars)
`,
	solution: String.raw`while True:
    text = input("Rating (1-5): ")
    try:
        stars = int(text)
    except ValueError:
        print("Not a number")
        continue
    if 1 <= stars <= 5:
        break
    print("Out of range")
print("Rating:", stars)
`,
	hints: [
		{
			en: 'The question has to repeat until the answer is good, so it goes inside a `while True:` loop that ends with `break`.',
			de: 'Die Frage muss sich wiederholen, bis die Antwort passt, also gehört sie in eine `while True:`-Schleife, die mit `break` endet.'
		},
		{
			en: 'Catch the `ValueError` of `int(...)`, print `Not a number` and `continue` with the next round. After that, check the range with `if`.',
			de: 'Fang den `ValueError` von `int(...)` ab, gib `Not a number` aus und mach mit `continue` in der nächsten Runde weiter. Prüf danach den Bereich mit `if`.'
		},
		{
			en: 'In the loop: `text = input(...)`, `try: stars = int(text)`, `except ValueError:` with the message and `continue`, then `if 1 <= stars <= 5: break` and otherwise `print("Out of range")`.',
			de: 'In der Schleife: `text = input(...)`, `try: stars = int(text)`, `except ValueError:` mit der Meldung und `continue`, dann `if 1 <= stars <= 5: break` und sonst `print("Out of range")`.'
		}
	],
	success: {
		en: 'Two checks, one for the kind of input and one for its range, and a loop that only ends on a good answer: a program that survives whatever is typed.',
		de: 'Zwei Tests, einer für die Art der Eingabe und einer für ihren Bereich, und eine Schleife, die nur bei einer guten Antwort endet: ein Programm, das jede Eingabe übersteht.'
	},
	cases: [
		{ stdin: 'great\n9\n4\n', stdout: 'Not a number\nOut of range\nRating: 4\n' },
		{ stdin: '5\n', stdout: 'Rating: 5\n' },
		{ stdin: '0\n-3\n\n1\n', stdout: 'Out of range\nOut of range\nNot a number\nRating: 1\n' },
		{ stdin: '3.5\n2\n', stdout: 'Not a number\nRating: 2\n' }
	]
};

export default [safeDivide, parseAge, rating];
