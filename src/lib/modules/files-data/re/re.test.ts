import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import type { HeapObject, TraceStep } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';
import specs from './traces.ts';
import traces from './traces.generated.json';

// Pins the claims content.{en,de}.md makes about the step-through, the Python panels, the Predict
// and the TryThis tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
const out = (code: string) => runProgram(code).stdout;

describe('files-data/re step-through', () => {
	const steps = traces.traces.log.steps as TraceStep[];

	it('has seventeen steps', () => {
		expect(steps).toHaveLength(17);
	});

	it('prints the two times, the middle line has no match', () => {
		expect(steps.map((s) => s.out).join('')).toBe("['08:15', '10:40']\n");
		const matches = steps.map((s) => {
			const v = s.frames[0]!.vars.find((b) => b.name === 'match')?.value;
			if (!v) return undefined;
			if (!('ref' in v)) return v.repr;
			return (s.heap.find((o) => o.id === v.ref) as HeapObject & { repr: string }).repr;
		});
		expect(matches).toContain("<re.Match object; span=(5, 13), match='at 08:15'>");
		expect(matches).toContain('None');
	});
});

describe.skipIf(!hasVenvPython())('files-data/re (Python in .venv)', () => {
	it('raw strings', () => {
		expect(out(examples.raw)).toBe('1\n2\n');
		expect(out('print("\\b" == "\\x08", len(r"\\d"))')).toBe('True 2\n');
	});

	it('pieces', () => {
		expect(out(examples.pieces)).toBe(
			"cat\n['hi_you', '42']\n['color', 'colour']\nueue\n12\n12\nNone\n"
		);
	});

	it('search and None', () => {
		expect(out(examples.search)).toBe("<re.Match object; span=(6, 8), match='66'>\n66\nNone\n");
	});

	it('groups', () => {
		expect(out(examples.groups)).toBe('09:30\n09\n30\n');
	});

	it('findall', () => {
		expect(out(examples.findall)).toBe(
			"['3', '12', '1']\n['09', '14']\n[('09', '30'), ('14', '45')]\n"
		);
	});

	it('sub', () => {
		expect(out(examples.sub)).toBe('call ###-####\ntoo many spaces\n');
	});

	it('fullmatch', () => {
		expect(out(examples.fullmatch)).toBe(
			"<re.Match object; span=(0, 5), match='12345'>\nNone\n" +
				"<re.Match object; span=(0, 5), match='12345'>\nTrue\nTrue\n"
		);
	});

	it('Predict output', () => {
		expect(out(examples.predict)).toBe("['3', '12', '1']\n");
	});

	it('the log trace', () => {
		expect(out(specs.log.code)).toBe("['08:15', '10:40']\n");
	});

	it('TryThis', () => {
		const edited = specs.log.code.replace('"no delivery"', '"no delivery at 9"');
		expect(out(edited)).toBe("['08:15', '10:40']\n");
		expect(out(edited.replace('at (\\d+:\\d+)', 'at (\\d+)'))).toBe("['08', '9', '10']\n");
	});

	it('mistakes', () => {
		expect(lastLine('import re\nre.search(r"xyz", "abc").group()')).toBe(
			"AttributeError: 'NoneType' object has no attribute 'group'"
		);
		expect(out('print(type(__import__("re").findall(r"\\d+", "12")[0]).__name__)')).toBe('str\n');
		expect(out(examples.greedy)).toBe('"red","green","blue"\n"red"\n"red"\n');
		expect(out('import re\nprint(re.match(r"\\d+", "apples 12"))')).toBe('None\n');
	});
});
