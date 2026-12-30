import { describe, expect, it } from 'vitest';
import { hasVenvPython, runFailing, runProgram, runSnippet } from '#lib/python/testing.ts';
import { terms } from './terms.ts';

describe('glossary', () => {
	it('every term has both languages and links 1–3 modules', () => {
		expect(terms.length).toBeGreaterThan(0);
		for (const x of terms) {
			for (const lang of ['en', 'de'] as const) {
				expect(x.term[lang].trim(), `${x.id} term.${lang}`).not.toBe('');
				expect(x.definition[lang].trim(), `${x.id} definition.${lang}`).not.toBe('');
			}
			expect(x.modules.length, x.id).toBeGreaterThan(0);
			expect(x.modules.length, x.id).toBeLessThanOrEqual(3);
		}
	});
});

// The definitions' claims about Python, checked against CPython 3.14 in .venv.
describe.skipIf(!hasVenvPython())('glossary claims (Python in .venv)', () => {
	const py = (code: string) => runSnippet(code).trim();

	it('string: the quotes are not part of the text; both kinds make the same string', () => {
		expect(py(`print("like this", len("abc"), "abc" == 'abc')`)).toBe('like this 3 True');
	});

	it('comment: Python ignores everything after #', () => {
		expect(py('print(1)  # print(2)\n# print(3)')).toBe('1');
	});

	it('variable / assignment: a name keeps its value; assigning again moves only that name', () => {
		expect(
			py('price = 3\ntotal = price * 2\nother = price\nprice = 4\nprint(price, total, other)')
		).toBe('4 6 3');
	});

	it('object: every value has a type; two names can point to the same object', () => {
		expect(py('a = [1]\nb = a\nprint(a is b, type(3).__name__)')).toBe('True int');
	});

	it('type and type conversion: str, int, float; int("36"), float("3.5"), str(42)', () => {
		expect(py('print(type("36").__name__, type(36).__name__, type(3.5).__name__)')).toBe(
			'str int float'
		);
		expect(py('print(int("36") + 1, float("3.5"), str(42) + "!")')).toBe('37 3.5 42!');
	});

	it('script / REPL: a bare expression in a script prints nothing', () => {
		expect(py('3 + 4\nprint("done")')).toBe('done');
	});

	it('syntax error vs runtime error: earlier output only for a runtime error', () => {
		const syntax = runProgram('print("a")\nprint(1 +)');
		expect([syntax.stdout, syntax.error?.type]).toEqual(['', 'SyntaxError']);
		const runtime = runProgram('print("a")\nprint(1 / 0)');
		expect([runtime.stdout, runtime.error?.type]).toEqual(['a\n', 'ZeroDivisionError']);
	});

	it('escape sequence, None, literals', () => {
		expect(runSnippet(String.raw`print("a\nb", "say \"hi\"")`)).toBe('a\nb say "hi"\n');
		expect(py('def f():\n    pass\n\n\nprint(f(), type(None).__name__)')).toBe('None NoneType');
	});

	it('operators: precedence, floor division, remainder, augmented assignment', () => {
		expect(py('print(2 + 3 * 2 ** 2, (2 + 3) * 2, 17 // 5, 17 % 5)')).toBe('14 10 3 2');
		expect(py('count = 4\ncount += 1\nprint(count)')).toBe('5');
		expect(py('print(round(3.14159, 2), round(3.7), round(2.5), round(3.5))')).toBe('3.14 4 2 4');
	});

	it('binary, hex, bitwise, scientific notation', () => {
		expect(py('print(0b101, 0xff, bin(5), hex(255), ~5, -5 - 1)')).toBe('5 255 0b101 0xff -6 -6');
		expect(py('print(1.5e3, 1e16)')).toBe('1500.0 1e+16');
	});

	it('booleans, truthiness, logical operators, short-circuit', () => {
		expect(py('print(3 < 5, 3 == 5, bool(0), bool(0.0), bool(""), bool(None), bool("x"))')).toBe(
			'True False False False False False True'
		);
		expect(py('print(True or False and False, not True or True)')).toBe('True True');
		expect(py('print(False and 1 / 0, True or 1 / 0)')).toBe('False True');
	});

	it('elif chain: only the first true block runs', () => {
		expect(py('x = 5\nif x > 1:\n    print("a")\nelif x > 2:\n    print("b")')).toBe('a');
	});

	it('loops: range, loop variable, break/continue, loop else', () => {
		expect(py('print(list(range(4)), list(range(2, 10, 3)))')).toBe('[0, 1, 2, 3] [2, 5, 8]');
		expect(py('for c in "abc":\n    pass\nprint(c)')).toBe('c');
		expect(
			py(
				'for i in range(5):\n    if i == 1:\n        continue\n    if i == 3:\n        break\n    print(i)'
			)
		).toBe('0\n2');
		expect(py('n = 0\nwhile True:\n    n += 1\n    if n == 3:\n        break\nprint(n)')).toBe('3');
		expect(py('for i in range(3):\n    pass\nelse:\n    print("no break")')).toBe('no break');
		expect(py('for i in range(3):\n    break\nelse:\n    print("no break")')).toBe('');
	});

	it('functions: def runs nothing, no return gives None, a default list is shared', () => {
		expect(py('def f():\n    print("x")\n\n\nprint("only this")')).toBe('only this');
		expect(
			py(
				'def add(item, items=[]):\n    items.append(item)\n    return items\n\n\nadd(1)\nprint(add(2))'
			)
		).toBe('[1, 2]');
		expect(
			py('def pay(amount, *, tip=0):\n    return amount + tip\n\n\nprint(pay(20, tip=3))')
		).toBe('23');
		expect(
			runFailing('def pay(amount, *, tip=0):\n    return amount + tip\n\n\npay(20, 3)')
				.stderr.trimEnd()
				.split('\n')
				.at(-1)
		).toBe('TypeError: pay() takes 1 positional argument but 2 were given');
		expect(py('def f():\n    """Say hi."""\n\n\nhelp(f)')).toBe(
			'Help on function f in module __main__:\n\nf()\n    Say hi.'
		);
		expect(py('def f():\n    return 1, 2\n\n\nlow, high = f()\nprint(f(), low, high)')).toBe(
			'(1, 2) 1 2'
		);
		expect(py('def f(*args, **kwargs):\n    return args, kwargs\n\n\nprint(f(1, 2, a=3))')).toBe(
			"((1, 2), {'a': 3})"
		);
	});

	it('scope: a local name hides the global one', () => {
		expect(
			py('total = 10\n\n\ndef f():\n    total = 8\n    return total\n\n\nprint(f(), total)')
		).toBe('8 10');
	});

	it('lists: index, slice, methods, aliasing, copies, nested rows, comprehension', () => {
		expect(py('items = [1, 2, 3, 4]\nprint(items[0], items[-1], items[1:3], items[::2])')).toBe(
			'1 4 [2, 3] [1, 3]'
		);
		expect(py('items = [1]\nprint(items[1:3] is items, items.append(4))')).toBe('False None');
		expect(runFailing('[1][1]').stderr.trimEnd().split('\n').at(-1)).toBe(
			'IndexError: list index out of range'
		);
		expect(
			py('a = [1]\nb = a\nb.append(2)\nc = a.copy()\nc.append(3)\nprint(a, a is b, a is c)')
		).toBe('[1, 2] True False');
		expect(
			py(
				'import copy\ngrid = [[1], [2]]\nshallow = grid[:]\ndeep = copy.deepcopy(grid)\nprint(shallow[0] is grid[0], deep[0] is grid[0], list(grid)[1] is grid[1])'
			)
		).toBe('True False True');
		expect(py('grid = [[0] * 3] * 3\ngrid[0][0] = 1\nprint(grid[2])')).toBe('[1, 0, 0]');
		expect(py('items = [-1, 2, 3]\nprint([x * 2 for x in items if x > 0])')).toBe('[4, 6]');
		expect(py('s = "abc"\nt = s\ns += "d"\nprint(t, s is t)')).toBe('abc False');
	});

	it('tuples, sets, dicts: comma, unpacking, set operations, keys, hashable, records', () => {
		expect(py('first, *rest = (1, 2, 3)\nprint(first, rest)')).toBe('1 [2, 3]');
		expect(
			py(
				'by_city = {}\nfor name, city in [("Ann", "Oslo"), ("Bo", "Rome"), ("Cy", "Oslo")]:\n    if city not in by_city:\n        by_city[city] = []\n    by_city[city].append(name)\nprint(by_city["Oslo"])'
			)
		).toBe("['Ann', 'Cy']");
		expect(py('print(type((5)).__name__, type((5,)).__name__)')).toBe('int tuple');
		expect(py('a, b = 1, 2\na, b = b, a\nprint(a, b)')).toBe('2 1');
		expect(py('a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a | b, a & b, a - b, type({}).__name__)')).toBe(
			'{1, 2, 3, 4} {2, 3} {1} dict'
		);
		expect(py('d = {"tea": 2.5}\nd["tea"] = 3\nprint(d, d.get("x", 0), "tea" in d, 3 in d)')).toBe(
			"{'tea': 3} 0 True False"
		);
		expect(runFailing('{"tea": 1}["x"]').stderr.trimEnd().split('\n').at(-1)).toBe("KeyError: 'x'");
		expect(py('s = {(1, "a"), 2, "b"}\nprint(len(s))')).toBe('3');
		expect(runFailing('{[1]}').stderr.trimEnd().split('\n').at(-1)).toBe(
			"TypeError: cannot use 'list' as a set element (unhashable type: 'list')"
		);
		expect(py('books = [{"title": "Dune"}, {"title": "Emma"}]\nprint(books[1]["title"])')).toBe(
			'Emma'
		);
	});

	it('stdlib: import binds names, seed repeats, dates add up, Counter counts', () => {
		expect(
			py(
				'import math\nfrom math import sqrt\nimport math as m\npi = 3\nprint(m is math, sqrt(16), pi, math.pi)'
			)
		).toBe('True 4.0 3 3.141592653589793');
		expect(
			py(
				'import random\nrandom.seed(7)\na = random.random()\nrandom.seed(7)\nprint(a == random.random())'
			)
		).toBe('True');
		expect(
			py(
				'from datetime import date, timedelta\nd = date(2026, 12, 28) + timedelta(days=21)\nprint(d, (d - date(2026, 12, 28)).days)'
			)
		).toBe('2027-01-18 21');
		expect(
			py(
				'from collections import Counter\nc = Counter(["a", "b", "a"])\nprint(c["z"], c.most_common(1))'
			)
		).toBe("0 [('a', 2)]");
	});

	it('text: f-strings, format specs, code points, string methods return new strings', () => {
		expect(py('name = "Ada"\nage = 36\nprint(f"{name} is {age}")')).toBe('Ada is 36');
		expect(py('x = 1234.5\nprint(f"[{x:.2f}][{7:>3}][{1234567:,}]")')).toBe(
			'[1234.50][  7][1,234,567]'
		);
		expect(py('print(ord("A"), chr(65), "Z" < "a")')).toBe('65 A True');
		expect(py('s = "abc"\nt = s.upper()\nprint(s, t, "abc"[0], "abc"[1:])')).toBe('abc ABC a bc');
	});

	it('exceptions: travel up, try/except, the tree, assert', () => {
		const last = (code: string) => runFailing(code).stderr.trimEnd().split('\n').at(-1);
		expect(last('def f():\n    return 1 / 0\n\n\ndef g():\n    return f()\n\n\ng()')).toBe(
			'ZeroDivisionError: division by zero'
		);
		expect(
			py(
				'try:\n    int("x")\n    print("no")\nexcept ValueError:\n    print("caught")\nprint("on")'
			)
		).toBe('caught\non');
		expect(
			py(
				'print(issubclass(KeyError, LookupError), issubclass(IndexError, LookupError), issubclass(ZeroDivisionError, Exception), issubclass(KeyboardInterrupt, Exception))'
			)
		).toBe('True True True False');
		expect(
			py(
				'try:\n    {}["a"]\nexcept LookupError:\n    print("lookup")\nexcept KeyError:\n    print("key")'
			)
		).toBe('lookup');
		expect(py('print("42".isdigit(), "-3".isdigit(), int("-3"))')).toBe('True False -3');
		expect(last('assert 1 > 2, "no"')).toBe('AssertionError: no');
	});

	it('files and data formats', () => {
		const files = { 'notes.txt': 'milk\neggs\n' };
		const run = (code: string) => runProgram(code, { files });
		expect(
			run(
				'with open("notes.txt", encoding="utf-8") as f:\n    print(repr(f.read()))\nprint(f.closed)'
			).stdout
		).toBe("'milk\\neggs\\n'\nTrue\n");
		expect(
			run(
				'with open("notes.txt", encoding="utf-8") as f:\n    for line in f:\n        print(repr(line))'
			).stdout
		).toBe("'milk\\n'\n'eggs\\n'\n");
		expect(run('open("notes.txt", "w", encoding="utf-8")').files['notes.txt']).toBe('');
		expect(
			run('with open("notes.txt", "a", encoding="utf-8") as f:\n    f.write("tea")').files[
				'notes.txt'
			]
		).toBe('milk\neggs\ntea');
		expect(py('import csv\nprint(next(csv.reader(["a,\\"b, c\\",7"])))')).toBe(
			"['a', 'b, c', '7']"
		);
		expect(
			py('import json\nprint(json.loads(\'[1, 2.5, "x", true, false, null, {"k": []}]\'))')
		).toBe("[1, 2.5, 'x', True, False, None, {'k': []}]");
		expect(py('from pathlib import Path\nprint(Path("logs") / "monday.txt")')).toBe(
			'logs/monday.txt'
		);
		expect(
			py(
				'import re\nt = "3 and 12"\nprint(re.search(r"\\d+", t).group(), re.findall(r"\\d+", t), re.search(r"x", t), re.sub(r"\\d+", "#", t))'
			)
		).toBe("3 ['3', '12'] None # and #");
	});

	it('class, instance, attribute, self, __init__: each instance has its own attributes', () => {
		const account =
			'class Account:\n    def __init__(self, owner, balance):\n        self.owner = owner\n' +
			'        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\n\n';
		expect(
			py(
				account +
					'acc = Account("Ada", 50)\nother = Account("Bob", 10)\nacc.deposit(20)\n' +
					'Account.deposit(acc, 5)\nprint(acc.balance, other.balance, type(acc).__name__)\n' +
					'print(acc.__init__("Cy", 0), (3 + 4j).real, "balance" in dir(acc))'
			)
		).toBe('75 10 Account\nNone 3.0 True');
	});

	it('class variable: one value on the class; a list there is shared; an instance can shadow it', () => {
		expect(
			py(
				'class Dog:\n    kind = "dog"\n    tricks = []\n\n\na = Dog()\nb = Dog()\n' +
					'a.tricks.append("sit")\nb.kind = "wolf"\nprint(a.kind, b.kind, Dog.kind, b.tricks)'
			)
		).toBe("dog wolf dog ['sit']");
	});

	it('inheritance: methods are inherited, super().__init__ runs the base, isinstance counts subclasses', () => {
		expect(
			py(
				'class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n' +
					'    def area(self):\n        return self.w * self.h\n\n\n' +
					'class Square(Rectangle):\n    def __init__(self, side):\n        super().__init__(side, side)\n\n\n' +
					'print(Square(3).area(), isinstance(Square(3), Rectangle))'
			)
		).toBe('9 True');
	});

	it('special methods: print uses __str__, repr and containers use __repr__, print falls back to __repr__', () => {
		expect(
			py(
				'class T:\n    def __repr__(self):\n        return "T()"\n\n    def __str__(self):\n        return "a T"\n\n\n' +
					'class R:\n    def __repr__(self):\n        return "R()"\n\n\n' +
					'print(T(), repr(T()), [T()], str(T()), R())'
			)
		).toBe('a T T() [T()] a T R()');
	});

	it('input(): returns a string, even for digits', () => {
		expect(runSnippet('x = input("? ")\nprint(type(x).__name__)', { stdin: '36\n' })).toBe(
			'? str\n'
		);
	});
	it('chapter 12: dict/set comprehension, lambda, key function, iterator', () => {
		expect(
			py(
				'words = ["ab", "c"]\nprint({w: len(w) for w in words}, sorted({w[0] for w in words}), type({}).__name__)'
			)
		).toBe("{'ab': 2, 'c': 1} ['a', 'c'] dict");
		expect(py('pairs = [("a", 2), ("b", 1)]\nprint(sorted(pairs, key=lambda pair: pair[1]))')).toBe(
			"[('b', 1), ('a', 2)]"
		);
		expect(py('print(sorted(["ccc", "a", "bb"], key=len))')).toBe("['a', 'bb', 'ccc']");
		expect(py('m = map(int, ["1", "2"])\nprint(next(m), list(m), list(m))')).toBe('1 [2] []');
	});

	it('chapter 12: closure, generator, generator expression', () => {
		expect(
			py(
				'def outer():\n    n = 0\n\n    def inner():\n        nonlocal n\n        n += 1\n        return n\n\n    return inner\n\n\nf = outer()\nf()\nprint(f())'
			)
		).toBe('2');
		expect(
			runFailing(
				'def gen():\n    print("run")\n    yield 1\n\n\ng = gen()\nprint(next(g))\nnext(g)'
			)
				.stderr.trim()
				.split('\n')
				.at(-1)
		).toBe('StopIteration');
		expect(
			runFailing(
				'def gen():\n    print("run")\n    yield 1\n\n\ng = gen()\nprint(next(g))\nnext(g)'
			).stdout
		).toBe('run\n1\n');
		expect(
			py('nums = [1, 2, 3]\nprint(sum(n * n for n in nums), type(n * n for n in nums).__name__)')
		).toBe('14 generator');
	});

	it('chapter 13: raise, else and finally, custom exception, __name__, package, unittest', () => {
		expect(
			py(
				'def check(age):\n    if age < 0:\n        raise ValueError("age cannot be negative")\n    print("not reached")\n\n\ndef read(age):\n    return check(age)\n\n\ntry:\n    read(-1)\nexcept ValueError as error:\n    print(error)'
			)
		).toBe('age cannot be negative');
		expect(
			py(
				'def f(x):\n    try:\n        1 / x\n    except ZeroDivisionError:\n        print("except")\n    else:\n        print("else")\n        return x\n    finally:\n        print("finally")\n\n\nf(1)\nf(0)'
			)
		).toBe('else\nfinally\nexcept\nfinally');
		const uncaught = runFailing('try:\n    1 / 0\nfinally:\n    print("finally")');
		expect(uncaught.stdout).toBe('finally\n');
		expect(uncaught.stderr.trim().split('\n').at(-1)).toBe('ZeroDivisionError: division by zero');
		expect(
			py(
				'class ShopError(Exception):\n    pass\n\n\nclass OutOfStockError(ShopError):\n    pass\n\n\ntry:\n    raise OutOfStockError("cake")\nexcept ShopError as error:\n    print(type(error).__name__, error)'
			)
		).toBe('OutOfStockError cake');
		const files = {
			'helper.py': 'print(__name__)\nif __name__ == "__main__":\n    print("direct")\n',
			'shop/__init__.py': 'print("init")\n',
			'shop/prices.py': 'VAT = 0.2\n'
		};
		expect(
			runProgram(
				'import helper\nimport shop.prices\nimport shop.prices\nprint(__name__, shop.prices.VAT)',
				{
					files
				}
			).stdout
		).toBe('helper\ninit\n__main__ 0.2\n');
		const tests = runProgram(
			'import unittest\n\n\nclass T(unittest.TestCase):\n    def test_one(self):\n        self.assertEqual(1 + 1, 3)\n\n\nunittest.main()'
		);
		expect(tests.stderr).toContain('AssertionError: 2 != 3');
		expect(tests.stderr).toMatch(/^Ran 1 test in /m);
	});

	it('ecosystem: arrays, masks, DataFrame and Series, a chart, a model fits and predicts', () => {
		expect(
			runProgram(
				'import numpy as np\n\nprint(np.array([1, 2, 3]) * 2, [1, 2, 3] * 2)\ntemps = np.array([18.5, 21.0, 23.5])\nprint(temps[temps > 20])'
			).stdout
		).toBe('[2 4 6] [1, 2, 3, 1, 2, 3]\n[21.  23.5]\n');
		expect(
			runProgram(
				'import pandas as pd\n\nsales = pd.DataFrame({"cups": [12, 7]})\nprint(type(sales).__name__, type(sales["cups"]).__name__)'
			).stdout
		).toBe('DataFrame Series\n');
		expect(
			runProgram(
				'from sklearn.linear_model import LinearRegression\n\nmodel = LinearRegression()\nmodel.fit([[1], [2], [3]], [2, 4, 6])\nprint(round(float(model.predict([[4]])[0]), 2))'
			).stdout
		).toBe('8.0\n');
		const chart = runProgram(
			'import matplotlib.pyplot as plt\n\nline, = plt.plot([12, 7, 15])\nprint([int(x) for x in line.get_xdata()])\nplt.bar(["coffee", "tea"], [36, 18])\nplt.show()'
		);
		expect(chart.stdout).toBe('[0, 1, 2]\n');
		expect(chart.images.length).toBe(1);
	});

	it('on your computer: sys.argv holds strings, script first; a cell shows its last expression', () => {
		expect(runProgram('import sys\n\nsys.argv = ["greet.py", "Ada"]\nprint(sys.argv)').stdout).toBe(
			"['greet.py', 'Ada']\n"
		);
		expect(
			runProgram('x = 2\nx * 3', { scope: 'glossary', fresh: true, display: true }).stdout
		).toBe('6\n');
	});

	it('keyword argument, conditional expression, enumerate, split and join, zip', () => {
		expect(py('print("a", "b", sep="-")')).toBe('a-b');
		expect(runFailing('print(sep="-", "a")').stderr).toContain('SyntaxError');
		expect(py('n = 0\nprint("a" if n > 0 else "b", "a" if n == 0 else "b")')).toBe('b a');
		expect(runFailing('x = 1 if True').stderr).toContain('SyntaxError');
		expect(py('for number, item in enumerate(["x", "y"]):\n    print(number, item)')).toBe(
			'0 x\n1 y'
		);
		expect(py('print([n for n, _ in enumerate("ab", start=1)])')).toBe('[1, 2]');
		expect(py('print("a b".split(), ", ".join(["a", "b"]))')).toBe("['a', 'b'] a, b");
		expect(py('print(list(zip([1, 2, 3], "ab")), dict(zip("ab", [1, 2])))')).toBe(
			"[(1, 'a'), (2, 'b')] {'a': 1, 'b': 2}"
		);
	});

	it('is vs ==: two equal objects, None, += on a list in place', () => {
		expect(py('a = 1000\nb = int("1000")\nprint(a == b, a is b, None is None)')).toBe(
			'True False True'
		);
		expect(py('a = [1]\nb = a\nb += [2]\nprint(a, b is a)\nb = b + [3]\nprint(a, b is a)')).toBe(
			'[1, 2] True\n[1, 2] False'
		);
	});
});
