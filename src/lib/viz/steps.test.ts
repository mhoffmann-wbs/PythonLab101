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
