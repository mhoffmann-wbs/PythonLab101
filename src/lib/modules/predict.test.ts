import { describe, expect, it } from 'vitest';
import { hasVenvPython, runPrograms } from '#lib/python/testing.ts';

// Every <Predict code={examples.x} output={…}> reveals `output` as the answer. Run the snippet in
// .venv and check that the answer is what Python prints (stdout, plus the error's last line).
const examples = import.meta.glob<Record<string, string>>('./*/*/examples.ts', {
	eager: true,
	import: 'default'
});
const contents = import.meta.glob<string>('./*/*/content.*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

interface Case {
	where: string;
	code: string;
	output: string;
}

const cases: Case[] = [];
for (const [path, text] of Object.entries(contents)) {
	const dir = path.slice(0, path.lastIndexOf('/'));
	for (const m of text.matchAll(/<Predict\s+code=\{examples\.(\w+)\}\s+output=\{([\s\S]*?)\}>/g)) {
		const code = examples[`${dir}/examples.ts`]?.[m[1]!];
		const output = new Function(`return (${m[2]});`)() as unknown;
		cases.push({ where: `${path} (${m[1]})`, code: code as string, output: output as string });
	}
}

describe('Predict answers', () => {
	it('every Predict names an example snippet and has a string answer', () => {
		expect(cases.length).toBeGreaterThan(0);
		for (const c of cases) {
			expect(typeof c.code, c.where).toBe('string');
			expect(typeof c.output, c.where).toBe('string');
		}
	});

	it.skipIf(!hasVenvPython())('every answer is what Python prints', () => {
		const results = runPrograms(cases.map((c) => ({ code: c.code })));
		cases.forEach((c, i) => {
			const r = results[i]!;
			const lastLine = r.error ? `${r.error.traceback.trimEnd().split('\n').at(-1)}\n` : '';
			const got = r.stdout + lastLine;
			// An answer may show only the output, or the output and the error's last line.
			expect([r.stdout, got], c.where).toContain(c.output);
		});
	});
});
