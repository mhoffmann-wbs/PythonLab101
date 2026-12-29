// Chapter 13 missions: Robust code. A check is one expression; checks run one after the other in the
// program's globals, so `(log := [])` in one check keeps `log` for the next. A check with `raises`
// passes when the call raises an exception of that name.
import type { Mission } from '../types.ts';

const quantity: Mission = {
	id: 'craft-quantity',
	chapter: 'craft',
	kind: 'function',
	title: { en: 'A sensible quantity', de: 'Eine sinnvolle Menge' },
	task: {
		en: `Write a function \`parse_quantity(text)\`. It turns text like \`"3"\` into the whole number \`3\` and returns it. A quantity of zero or below makes no sense in an order: then the function raises a \`ValueError\` with a message of your choice. Text that is not a whole number at all, such as \`"abc"\`, also ends in a \`ValueError\`.

\`\`\`
parse_quantity("3")   # 3
parse_quantity("0")   # ValueError
parse_quantity("-2")  # ValueError
\`\`\``,
		de: `Schreib eine Funktion \`parse_quantity(text)\`. Sie macht aus Text wie \`"3"\` die ganze Zahl \`3\` und gibt sie zurück. Eine Menge von null oder darunter ergibt in einer Bestellung keinen Sinn: Dann löst die Funktion einen \`ValueError\` mit einer Meldung deiner Wahl aus. Text, der gar keine ganze Zahl ist, etwa \`"abc"\`, endet ebenfalls in einem \`ValueError\`.

\`\`\`
parse_quantity("3")   # 3
parse_quantity("0")   # ValueError
parse_quantity("-2")  # ValueError
\`\`\``
	},
	starter: String.raw`def parse_quantity(text):
    quantity = int(text)
    return quantity
`,
	solution: String.raw`def parse_quantity(text):
    quantity = int(text)
    if quantity <= 0:
        raise ValueError("the quantity must be at least 1")
    return quantity
`,
	hints: [
		{
			en: 'The starter already fails for `"abc"`, because `int` raises the `ValueError` itself. But `"0"` converts fine, and the function returns `0` instead of raising.',
			de: 'Für `"abc"` scheitert das Startprogramm schon, denn `int` löst den `ValueError` selbst aus. Aber `"0"` lässt sich umwandeln, und die Funktion gibt `0` zurück, statt eine Ausnahme auszulösen.'
		},
		{
			en: 'After the conversion, check the number. If it is not above zero, raise the exception yourself instead of returning.',
			de: 'Prüfe nach der Umwandlung die Zahl. Ist sie nicht größer als null, löse die Ausnahme selbst aus, statt etwas zurückzugeben.'
		},
		{
			en: 'Between the two lines, add `if quantity <= 0:` and, indented below it, `raise ValueError("the quantity must be at least 1")`.',
			de: 'Füge zwischen den beiden Zeilen `if quantity <= 0:` ein und eingerückt darunter `raise ValueError("the quantity must be at least 1")`.'
		}
	],
	success: {
		en: 'Your function now refuses bad data with the same kind of exception `int` uses, so a caller handles both problems with one `except ValueError:`.',
		de: 'Deine Funktion weist schlechte Daten jetzt mit derselben Art von Ausnahme zurück, die auch `int` benutzt, also behandelt ein Aufrufer beide Probleme mit einem `except ValueError:`.'
	},
	checks: [
		{ call: 'parse_quantity("3")', expect: '3' },
		{ call: 'parse_quantity("12")', expect: '12' },
		{ call: 'parse_quantity("0")', raises: 'ValueError' },
		{ call: 'parse_quantity("-2")', raises: 'ValueError' },
		{ call: 'parse_quantity("abc")', raises: 'ValueError' }
	]
};

const logbook: Mission = {
	id: 'craft-logbook',
	chapter: 'craft',
	kind: 'function',
	title: { en: 'Always close the logbook', de: 'Das Logbuch immer schließen' },
	task: {
		en: `Write a function \`add_prices(prices, log)\`. It gets a list of prices and a list \`log\`. It first appends \`"open"\` to \`log\`, then adds up the prices and returns the sum. A negative price is a mistake: then the function raises a \`ValueError\`. Whether it returns or raises, \`"close"\` must be appended to \`log\` at the end.

\`\`\`
log = []
add_prices([2, 3], log)   # 5, and log is ['open', 'close']
log = []
add_prices([2, -1], log)  # ValueError, and log is ['open', 'close']
\`\`\``,
		de: `Schreib eine Funktion \`add_prices(prices, log)\`. Sie bekommt eine Liste von Preisen und eine Liste \`log\`. Zuerst hängt sie \`"open"\` an \`log\` an, dann addiert sie die Preise und gibt die Summe zurück. Ein negativer Preis ist ein Fehler: Dann löst die Funktion einen \`ValueError\` aus. Ob sie etwas zurückgibt oder eine Ausnahme auslöst, am Ende muss \`"close"\` an \`log\` angehängt werden.

\`\`\`
log = []
add_prices([2, 3], log)   # 5, und log ist ['open', 'close']
log = []
add_prices([2, -1], log)  # ValueError, und log ist ['open', 'close']
\`\`\``
	},
	starter: String.raw`def add_prices(prices, log):
    log.append("open")
    total = 0
    for price in prices:
        if price < 0:
            raise ValueError("a price cannot be negative")
        total += price
    log.append("close")
    return total
`,
	solution: String.raw`def add_prices(prices, log):
    log.append("open")
    try:
        total = 0
        for price in prices:
            if price < 0:
                raise ValueError("a price cannot be negative")
            total += price
        return total
    finally:
        log.append("close")
`,
	hints: [
		{
			en: 'With `[2, -1]` the starter raises the `ValueError` as it should, but the `raise` leaves the function at once: the line that appends `"close"` never runs.',
			de: 'Mit `[2, -1]` löst das Startprogramm den `ValueError` aus, wie es soll, aber `raise` verlässt die Funktion sofort: Die Zeile, die `"close"` anhängt, läuft nie.'
		},
		{
			en: 'A `finally` block runs however its try block ends: normally, with `return`, or with an exception that goes on to the caller.',
			de: 'Ein `finally`-Block läuft, egal wie sein try-Block endet: normal, mit `return` oder mit einer Ausnahme, die zum Aufrufer weitergeht.'
		},
		{
			en: 'Put everything after `log.append("open")` into a `try:` block, including `return total`, and move `log.append("close")` into a `finally:` block below it. No `except` is needed: the exception should reach the caller.',
			de: 'Pack alles nach `log.append("open")` in einen `try:`-Block, auch `return total`, und verschiebe `log.append("close")` in einen `finally:`-Block darunter. Ein `except` brauchst du nicht: Die Ausnahme soll beim Aufrufer ankommen.'
		}
	],
	success: {
		en: '`finally` cleans up on every way out of the try block, and the exception still travels on to the caller.',
		de: '`finally` räumt auf jedem Weg aus dem try-Block auf, und die Ausnahme wandert trotzdem weiter zum Aufrufer.'
	},
	checks: [
		{ call: 'add_prices([2, 3], (log := []))', expect: '5' },
		{ call: 'log', expect: "['open', 'close']" },
		{ call: 'add_prices([2, -1], (log := []))', raises: 'ValueError' },
		{ call: 'log', expect: "['open', 'close']" },
		{ call: 'add_prices([], (log := []))', expect: '0' },
		{ call: 'log', expect: "['open', 'close']" }
	]
};

const funds: Mission = {
	id: 'craft-funds',
	chapter: 'craft',
	kind: 'function',
	title: { en: 'Not enough money', de: 'Nicht genug Geld' },
	task: {
		en: `Define your own exception class \`NotEnoughMoney\`, a kind of \`Exception\`. Then write a function \`withdraw(balance, amount)\` that returns the balance after taking \`amount\` away. If \`amount\` is more than \`balance\`, nothing is taken: the function raises a \`NotEnoughMoney\` instead.

\`\`\`
withdraw(50, 20)  # 30
withdraw(10, 20)  # NotEnoughMoney
\`\`\``,
		de: `Definiere deine eigene Ausnahmeklasse \`NotEnoughMoney\`, eine Art von \`Exception\`. Schreib dann eine Funktion \`withdraw(balance, amount)\`, die den Kontostand zurückgibt, nachdem \`amount\` abgehoben wurde. Ist \`amount\` größer als \`balance\`, wird nichts abgehoben: Die Funktion löst stattdessen eine \`NotEnoughMoney\` aus.

\`\`\`
withdraw(50, 20)  # 30
withdraw(10, 20)  # NotEnoughMoney
\`\`\``
	},
	starter: String.raw`def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("not enough money")
    return balance - amount
`,
	solution: String.raw`class NotEnoughMoney(Exception):
    """Raised when a withdrawal is larger than the balance."""


def withdraw(balance, amount):
    if amount > balance:
        raise NotEnoughMoney(f"{amount} is more than {balance}")
    return balance - amount
`,
	hints: [
		{
			en: 'The starter raises a `ValueError`. That works, but a caller cannot tell "not enough money" apart from any other bad value. The check expects an exception named `NotEnoughMoney`.',
			de: 'Das Startprogramm löst einen `ValueError` aus. Das funktioniert, aber ein Aufrufer kann „nicht genug Geld“ nicht von jedem anderen falschen Wert unterscheiden. Der Test erwartet eine Ausnahme namens `NotEnoughMoney`.'
		},
		{
			en: 'Your own kind of exception is a class that inherits from `Exception`. Its body can be just a docstring or `pass`.',
			de: 'Deine eigene Art von Ausnahme ist eine Klasse, die von `Exception` erbt. Ihr Körper kann nur ein Docstring oder `pass` sein.'
		},
		{
			en: 'Above the function, write `class NotEnoughMoney(Exception):` with `pass` indented below it, and raise `NotEnoughMoney("not enough money")` instead of the `ValueError`.',
			de: 'Schreib über die Funktion `class NotEnoughMoney(Exception):` mit `pass` eingerückt darunter, und löse `NotEnoughMoney("not enough money")` statt des `ValueError` aus.'
		}
	],
	success: {
		en: 'A caller can now write `except NotEnoughMoney:` and react to exactly this problem, while `except Exception:` still catches it too.',
		de: 'Ein Aufrufer kann jetzt `except NotEnoughMoney:` schreiben und genau auf dieses Problem reagieren, und `except Exception:` fängt es trotzdem auch.'
	},
	checks: [
		{ call: 'withdraw(50, 20)', expect: '30' },
		{ call: 'withdraw(20, 20)', expect: '0' },
		{ call: 'withdraw(10, 20)', raises: 'NotEnoughMoney' },
		{ call: 'issubclass(NotEnoughMoney, Exception)', expect: 'True' }
	]
};

export default [quantity, logbook, funds];
