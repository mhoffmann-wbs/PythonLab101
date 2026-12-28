import { describe, expect, it } from 'vitest';
import { hasVenvPython, runFailing, runProgram } from '#lib/python/testing.ts';
import type { TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const out = (code: string, stdin = '') => runProgram(code, { stdin }).stdout;

describe('text/string-methods step-through', () => {
	const steps = traces.traces.clean.steps as TraceStep[];
	const ref = (i: number, name: string) => {
		const v = steps[i]!.frames[0]!.vars.find((b) => b.name === name)?.value;
		return v && 'ref' in v ? v.ref : null;
	};
	type Obj = { repr: string };
	const repr = (i: number, id: number) => (steps[i]!.heap.find((o) => o.id === id) as Obj).repr;

	it('has seven steps', () => {
		expect(steps).toHaveLength(7);
	});

	it('input gives one string, upper makes a second one and raw keeps the old one', () => {
		expect(steps[1]!.heap).toHaveLength(1);
		expect(repr(1, ref(1, 'raw')!)).toBe("'  Yes '");
		expect(steps[2]!.heap).toHaveLength(2);
		expect(ref(2, 'shout')).not.toBe(ref(2, 'raw'));
		expect(repr(2, ref(2, 'shout')!)).toBe("'  YES '");
		expect(repr(2, ref(2, 'raw')!)).toBe("'  Yes '");
	});

	it('raw.lower() alone leaves no new object and raw is unchanged', () => {
		expect(ref(3, 'raw')).toBe(ref(2, 'raw'));
		expect(steps[3]!.heap).toHaveLength(2);
		expect(steps[4]!.out.endsWith("'  Yes '\n")).toBe(true);
	});

	it('the chain gives clean a new string, the middle one has no name', () => {
		expect(steps[5]!.heap).toHaveLength(3);
		expect(repr(5, ref(5, 'clean')!)).toBe("'yes'");
		expect(steps[5]!.heap.map((o) => (o as unknown as Obj).repr)).not.toContain("'Yes'");
		expect(steps[6]!.out.endsWith("'yes'\n")).toBe(true);
	});
});

describe.skipIf(!hasVenvPython())('text/string-methods (Python in .venv)', () => {
	it('the memory example behaves as described', () => {
		expect(out(specs.clean.code, '  Yes \n')).toBe("Continue?   Yes \n'  Yes '\n'yes'\n");
	});

	it('case: upper, lower, title, capitalize, and name is unchanged', () => {
		expect(runProgram(examples.case).stdout).toBe(
			'ADA LOVELACE ada lovelace\nAda Lovelace Ada lovelace\nada LOVELACE\n'
		);
	});

	it('trim: strip, lstrip, rstrip, strip with characters, replace', () => {
		expect(runProgram(examples.trim).stdout).toBe("'hello' 'hello \\n' '  hello'\nhi\nabc\n");
	});

	it('search: find, count, startswith, endswith, index', () => {
		expect(runProgram(examples.search).stdout).toBe('1 -1\n2 4\nTrue True\n7\n');
	});

	it('email: the cleaning example', () => {
		expect(out(examples.email, '  Ada@Example.COM  \n')).toBe(
			"Email:   Ada@Example.COM  \n'ada@example.com'\nTrue\nada@demo.com\n"
		);
	});

	it('the opening claim: three of four answers fail a comparison with "yes"', () => {
		expect(
			runProgram('for a in ["yes", "Yes", "YES", "  yes "]:\n    print(a == "yes")').stdout
		).toBe('True\nFalse\nFalse\nFalse\n');
		expect(
			runProgram('for a in ["yes", "Yes", "YES", "  yes "]:\n    print(a.strip().lower() == "yes")')
				.stdout
		).toBe('True\nTrue\nTrue\nTrue\n');
	});

	it('Predict output', () => {
		expect(runProgram(examples.predict).stdout).toBe('4\nMiSSiSSippi\n8 -1\n');
	});

	it('TryThis: raw = raw.lower() rebinds raw', () => {
		const code = specs.clean.code.replace('\nraw.lower()', '\nraw = raw.lower()');
		expect(out(code, '  Yes \n')).toBe("Continue?   Yes \n'  yes '\n'yes'\n");
	});

	it('TryThis: a last line name.upper() prints nothing', () => {
		expect(runProgram(`${examples.case}\nname.upper()`).stdout).toBe(
			runProgram(examples.case).stdout
		);
	});

	it('mistakes: missing parentheses, find as truth value, index, capitals', () => {
		expect(runProgram('name = "ada"\nprint(name.upper)').stdout).toContain('built-in method upper');
		expect(runProgram('print(bool("abc".find("z")), bool("abc".find("a")))').stdout).toBe(
			'True False\n'
		);
		expect(runProgram('print("abc".find("z") != -1)').stdout).toBe('False\n');
		expect(runFailing('"abc".index("z")').stderr.trimEnd().split('\n').at(-1)).toBe(
			'ValueError: substring not found'
		);
		expect(runProgram('print("Yes" == "yes", "Hello".find("h"))').stdout).toBe('False -1\n');
	});

	it('methods keep the string and name.upper() alone changes nothing', () => {
		expect(runProgram('name = "ada"\nname.upper()\nprint(name)').stdout).toBe('ada\n');
		expect(runProgram('name = "ada"\nname = name.upper()\nprint(name)').stdout).toBe('ADA\n');
	});
});
