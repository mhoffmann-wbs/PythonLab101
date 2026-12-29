import { describe, expect, it } from 'vitest';
import { hasVenvPython, traceSnippets } from '#lib/python/testing.ts';
import {
	bindingKey,
	changedBindings,
	changedObjects,
	codeParts,
	describeStep,
	outputUpTo,
	previousLine
} from './steps.ts';

describe.skipIf(!hasVenvPython())('step helpers on real traces', () => {
	const [alias, call, rebind, gen] = traceSnippets([
		{ code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(a)' },
		{ code: 'def double(n):\n    return n * 2\n\nx = double(4)' },
		{ code: 'x = 300\nx = x + 1', heap: 'all' },
		{ code: 'def gen():\n    yield 1\n\ng = gen()\nv = next(g)' }
	]);
	const say = (trace: typeof alias, i: number) => ({
		en: describeStep(trace, i, 'en'),
		de: describeStep(trace, i, 'de')
	});

	it('says what each line did, then what runs next', () => {
		expect(say(alias, 0).en).toEqual(['The program starts. Line 1 runs first.']);
		expect(say(alias, 1)).toEqual({
			en: ['`a` now points to a new list.', 'Next: line 2.'],
			de: ['`a` zeigt jetzt auf eine neue Liste.', 'Als Nächstes: Zeile 2.']
		});
		expect(say(alias, 2)).toEqual({
			en: ['`b` now points to the same list as `a`.', 'Next: line 3.'],
			de: ['`b` zeigt jetzt auf dieselbe Liste wie `a`.', 'Als Nächstes: Zeile 3.']
		});
		expect(say(alias, 3)).toEqual({
			en: ['The list that `a` points to changed.', 'Next: line 4.'],
			de: ['Die Liste, auf die `a` zeigt, hat sich geändert.', 'Als Nächstes: Zeile 4.']
		});
		expect(say(alias, 4).en).toEqual(['The program has finished.']);
	});

	it('describes a call, its return and the result', () => {
		const texts = call.steps.map((_, i) => describeStep(call, i, 'en'));
		expect(texts).toEqual([
			['The program starts. Line 1 runs first.'],
			['`double` now points to a new function.', 'Next: line 4.'],
			['`double()` is called: a new frame holds its names.', 'Next: line 2.'],
			['`double()` returns `8`; its frame goes away.'],
			['`x` is now `8`.', 'The program has finished.']
		]);
		expect(describeStep(call, 3, 'de')).toEqual([
			'`double()` gibt `8` zurück; ihr Frame verschwindet.'
		]);
	});

	it("names scalar objects with heap: 'all'", () => {
		expect(say(rebind, 2)).toEqual({
			en: ['`x` now points to a new int object `301`.', 'The program has finished.'],
			de: ['`x` zeigt jetzt auf ein neues int-Objekt `301`.', 'Das Programm ist fertig.']
		});
	});

	it('describes a yield and a generator with the German accusative', () => {
		const y = gen.steps.findIndex((s) => s.event === 'yield');
		expect(say(gen, y).en.at(-1)).toBe('`gen` hands out `1` and pauses.');
		const made = gen.steps.findIndex((s) => s.frames[0]!.vars.some((b) => b.name === 'g'));
		expect(say(gen, made).de[0]).toBe('`g` zeigt jetzt auf einen neuen Generator.');
	});

	it('marks changed names and objects, and collects the output', () => {
		expect(changedBindings(alias, 2)).toEqual(new Set([bindingKey(1, 'b')]));
		expect(changedObjects(alias, 3)).toEqual(new Set([1]));
		expect(changedObjects(alias, 2)).toEqual(new Set());
		expect(outputUpTo(alias, 3)).toBe('');
		expect(outputUpTo(alias, 4)).toBe('[1, 2, 3]\n');
		expect(previousLine(alias, 3)).toBe(3);
		expect(previousLine(alias, 0)).toBeNull();
	});
});

describe.skipIf(!hasVenvPython())('step helpers on classes and objects', () => {
	const [obj] = traceSnippets([
		{
			code:
				'class Counter:\n    total = 0\n\n    def __init__(self, start):\n' +
				'        self.count = start\n        self.log = []\n        Counter.total += 1\n\n' +
				'    def add(self, n):\n        self.count += n\n\n\na = Counter(0)\na.add(5)'
		}
	]);
	const texts = (lang: 'en' | 'de') => obj.steps.map((_, i) => describeStep(obj, i, lang));

	it('a class statement is one step: the class body is not traced', () => {
		expect(obj.steps.map((s) => s.line)).toEqual([1, 13, 5, 6, 7, 7, 14, 10, 10, null]);
		expect(obj.steps.every((s) => s.frames.every((f) => f.name !== 'Counter'))).toBe(true);
	});

	it('names the new object, self, and the attributes that change', () => {
		expect(texts('en')).toEqual([
			['The program starts. Line 1 runs first.'],
			['`Counter` now points to a new class.', 'Next: line 13.'],
			[
				'A new Counter object is made, and `__init__()` is called to set it up: `self` points to it.',
				'Next: line 5.'
			],
			['`self.count` is now `0`.', 'Next: line 6.'],
			['`self.log` now points to a new list.', 'Next: line 7.'],
			['`Counter.total` is now `1`.', '`__init__()` returns `None`; its frame goes away.'],
			['`a` now points to a Counter object.', 'Next: line 14.'],
			[
				'`a.add()` is called: a new frame holds its names, and `self` points to the same Counter object as `a`.',
				'Next: line 10.'
			],
			['`self.count` is now `5`.', '`add()` returns `None`; its frame goes away.'],
			['The program has finished.']
		]);
		expect(texts('de')[2]![0]).toBe(
			'Ein neues Counter-Objekt entsteht, und `__init__()` wird aufgerufen, um es einzurichten: `self` zeigt darauf.'
		);
		expect(texts('de')[7]![0]).toBe(
			'`a.add()` wird aufgerufen: Ein neuer Frame hält ihre Namen, und `self` zeigt auf dasselbe Counter-Objekt wie `a`.'
		);
		expect(texts('de')[5]![0]).toBe('`Counter.total` ist jetzt `1`.');
	});
});

describe.skipIf(!hasVenvPython())('step helpers on a method called from a method', () => {
	const [sub] = traceSnippets([
		{
			code:
				'class Shape:\n    def __init__(self, name):\n        self.name = name\n\n\n' +
				'class Square(Shape):\n    def __init__(self, side):\n' +
				'        super().__init__("square")\n        self.side = side\n\n\nsq = Square(3)'
		}
	]);

	it('super().__init__ runs on the same object, not on a name from an outer frame', () => {
		const i = sub.steps.findIndex((s) => s.frames.length === 3);
		expect(describeStep(sub, i, 'en')[0]).toBe(
			'`__init__()` is called on the same Square object: a new frame holds its names, and `self` points to that object again.'
		);
		expect(describeStep(sub, i, 'de')[0]).toBe(
			'`__init__()` wird auf demselben Square-Objekt aufgerufen: Ein neuer Frame hält ihre Namen, und `self` zeigt wieder auf dieses Objekt.'
		);
	});
});

describe.skipIf(!hasVenvPython())('step helpers on closures, lambdas and generators', () => {
	const [closure, lam, genexpr, loop] = traceSnippets([
		{
			code:
				'def make_counter():\n    count = 0\n\n    def step():\n        nonlocal count\n' +
				'        count += 1\n        return count\n\n    return step\n\n\ntick = make_counter()\nprint(tick())'
		},
		{ code: 'double = lambda x: x * 2\nprint(double(4))' },
		{ code: 'nums = [1, 2]\ntotal = sum(n * n for n in nums)' },
		{
			code:
				'def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\n\n' +
				'for x in countdown(1):\n    print(x)'
		}
	]);
	const texts = (trace: typeof closure, lang: 'en' | 'de') =>
		trace.steps.map((_, i) => describeStep(trace, i, lang));

	it('names the function another name points to, and the cell a closure keeps', () => {
		expect(texts(closure, 'en')[6]).toEqual([
			'`tick` now points to the function `step`.',
			'Next: line 13.'
		]);
		expect(texts(closure, 'en')[8]).toEqual([
			'`count` is now `1`.',
			'`count` lives in a cell that `tick` keeps, so the new value stays after the call.',
			'Next: line 7.'
		]);
		expect(texts(closure, 'de')[8]![1]).toBe(
			'`count` liegt in einer Zelle, die `tick` behält, so bleibt der neue Wert nach dem Aufruf erhalten.'
		);
	});

	it('calls a lambda "the lambda function"', () => {
		expect(texts(lam, 'en')).toEqual([
			['The program starts. Line 1 runs first.'],
			['`double` now points to a new lambda function.', 'Next: line 2.'],
			['The lambda function is called: a new frame holds its names.', 'Next: line 1.'],
			['The lambda function returns `8`; its frame goes away.'],
			['The program has finished.']
		]);
		expect(texts(lam, 'de')[1]![0]).toBe('`double` zeigt jetzt auf eine neue Lambda-Funktion.');
	});

	it('a generator starts running, pauses, resumes and runs out of values', () => {
		expect(loop.steps.filter((s) => s.frames.at(-1)!.generator).length).toBeGreaterThan(0);
		expect(texts(loop, 'en')[2]![0]).toBe('`countdown` starts running: its frame holds its names.');
		expect(texts(loop, 'en')[7]![0]).toBe('`countdown` resumes where it paused.');
		expect(texts(loop, 'en')[9]).toEqual([
			'`countdown` has no more values: it is finished, and its frame goes away.'
		]);
		expect(texts(loop, 'de')[2]![0]).toBe(
			'`countdown` beginnt zu laufen: Sein Frame hält seine Namen.'
		);
		expect(texts(genexpr, 'en')[3]).toEqual([
			'`n` is now `1`.',
			'The generator expression hands out `1` and pauses.'
		]);
		expect(texts(genexpr, 'de')[7]).toEqual([
			'Der Generatorausdruck hat keine Werte mehr: Er ist fertig, und sein Frame verschwindet.'
		]);
	});

	it('an exception that is not caught leaves its frame and goes on in the caller', () => {
		const [raised] = traceSnippets([
			{
				code: 'def check(n):\n    if n < 0:\n        raise ValueError("negative")\n\n\ntry:\n    check(-1)\nexcept ValueError:\n    print("caught")'
			}
		]);
		const at = raised!.steps.findIndex((s) => s.event === 'exception');
		const say = (trace: typeof raised, i: number) => ({
			en: describeStep(trace!, i, 'en'),
			de: describeStep(trace!, i, 'de')
		});
		expect(describeStep(raised!, at, 'en')).toEqual(['Line 3 raises `ValueError: negative`.']);
		expect(say(raised!, at + 1)).toEqual({
			en: [
				'`check()` does not catch the `ValueError`: its frame goes away.',
				'The exception goes on at line 7 in the `Global` frame, where the call was.'
			],
			de: [
				'`check()` fängt die Ausnahme `ValueError` nicht ab: Ihr Frame verschwindet.',
				'Sie geht in Zeile 7 im `Global`-Frame weiter, wo der Aufruf stand.'
			]
		});
		expect(say(raised!, at + 2)).toEqual({
			en: ['Python skips the rest of the block and jumps to line 8.'],
			de: ['Python überspringt den Rest des Blocks und springt zu Zeile 8.']
		});
	});
});

describe('codeParts', () => {
	it('splits backtick spans into code parts', () => {
		expect(codeParts('`b` points to `a`.')).toEqual([
			{ code: true, text: 'b' },
			{ code: false, text: ' points to ' },
			{ code: true, text: 'a' },
			{ code: false, text: '.' }
		]);
	});
});
