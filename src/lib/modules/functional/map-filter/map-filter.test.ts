import { describe, expect, it } from 'vitest';
import { hasVenvPython, runFailing, runProgram, runSnippet } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (out: string) => out.trimEnd().split('\n').at(-1);
const out = (code: string) => runProgram(code).stdout;

describe('functional/map-filter step-through', () => {
	const steps = traces.traces.convert.steps as TraceStep[];
	const reprOf = (v: unknown) => (v && typeof v === 'object' && 'repr' in v ? v.repr : '#');
	const calls = steps.filter((s) => s.event === 'line' && s.frames.at(-1)!.name === 'to_celsius');

	it('to_celsius is defined on line 1 and not called from the code', () => {
		expect(steps[1]!.line).toBe(5);
		expect(steps[1]!.frames.map((f) => f.name)).toEqual(['Global']);
		expect(examples.convert.split('\n').slice(1).join('\n')).not.toContain('to_celsius(');
	});

	it('the frame to_celsius appears three times: f is 50, 68, 86, returning 10, 20, 30', () => {
		expect(calls.map((s) => reprOf(s.frames.at(-1)!.vars[0]!.value))).toEqual(['50', '68', '86']);
		const returns = steps.filter((s) => s.event === 'return');
		expect(returns.map((s) => reprOf(s.retval))).toEqual(['10', '20', '30']);
	});

	it('celsius gets its name only afterwards, temps is unchanged, output is [10, 20, 30]', () => {
		const before = steps[8]!.frames[0]!.vars.map((b) => b.name);
		expect(before).not.toContain('celsius');
		const after = steps[9]!.frames[0]!.vars.map((b) => b.name);
		expect(after).toContain('celsius');
		expect(steps.map((s) => s.out).join('')).toBe('[10, 20, 30]\n');
	});
});

describe.skipIf(!hasVenvPython())('functional/map-filter (Python in .venv)', () => {
	it('convert: [10, 20, 30]', () => {
		expect(out(examples.convert)).toBe('[10, 20, 30]\n');
	});

	it('named: int on split pieces, str.strip on names', () => {
		expect(out(examples.named)).toBe("[4, 8, 15]\n['ada', 'bob']\n");
	});

	it('warm: [25, 31]', () => {
		expect(out(examples.warm)).toBe('[25, 31]\n');
	});

	it('iterator: next twice, then the rest, then empty', () => {
		expect(out(examples.iterator)).toBe('1\n2\n[3]\n[]\n');
	});

	it('Predict: the second list is empty', () => {
		expect(out(examples.predict)).toBe('[2, 4, 6]\n[]\n');
	});

	it('printing a map object shows <map object at ...>', () => {
		expect(runSnippet(examples.printMap)).toMatch(/^<map object at 0x[0-9a-f]+>\n$/);
	});

	it('comprehension: same results', () => {
		expect(out(examples.comprehension)).toBe('[4, 8, 15]\n[25, 31]\n');
	});

	it('filter(None, ...) drops falsy items', () => {
		expect(out(examples.truthy)).toBe("['ada', 'bob']\n");
		expect(runSnippet('print(list(filter(None, [0, 1, "", None, "a"])))')).toBe("[1, 'a']\n");
	});

	it('any and all, also on empty input', () => {
		expect(out(examples.anyAll)).toBe('True\nFalse\nFalse\nTrue\n');
	});

	it('short circuit: 7 is never checked', () => {
		expect(out(examples.shortCircuit)).toBe('checking 3\nchecking 20\nTrue\n');
	});

	it('TryThis: all stops at the first false item', () => {
		const all = examples.shortCircuit.replace('any(', 'all(');
		expect(out(all)).toBe('checking 3\nFalse\n');
	});

	it('TryThis: < keeps the cool temperatures', () => {
		expect(out(examples.warm.replace('t > 20', 't < 20'))).toBe('[18, 12]\n');
	});

	it('mistake: calling the function yourself', () => {
		expect(lastLine(runFailing(examples.parens).stderr)).toBe(
			"TypeError: to_celsius() missing 1 required positional argument: 'f'"
		);
	});

	it('mistake: mapping over an unsplit string', () => {
		expect(lastLine(runFailing(examples.noSplit).stderr)).toBe(
			"ValueError: invalid literal for int() with base 10: ' '"
		);
	});
});
