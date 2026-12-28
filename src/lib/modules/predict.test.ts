import { describe, expect, it } from 'vitest';
import { hasVenvPython, runPrograms } from '#lib/python/testing.ts';

// Every <Predict code={examples.x} output={…}> reveals `output` as the answer. Run the snippet in
// .venv and check that the answer is what Python prints (stdout, plus the error's last line).
// `<Predict code={examples.x} files={files.y} output={…}>` runs it with the module's files.ts entry.
const examples = import.meta.glob<Record<string, string>>('./*/*/examples.ts', {
	eager: true,
	import: 'default'
});
const fileSets = import.meta.glob<Record<string, Record<string, string>>>('./*/*/files.ts', {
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
	files?: Record<string, string>;
	output: string;
}

const cases: Case[] = [];
for (const [path, text] of Object.entries(contents)) {
	const dir = path.slice(0, path.lastIndexOf('/'));
	const pattern =
		/<Predict\s+code=\{examples\.(\w+)\}\s+(?:files=\{files\.(\w+)\}\s+)?output=\{([\s\S]*?)\}>/g;
	for (const m of text.matchAll(pattern)) {
		const code = examples[`${dir}/examples.ts`]?.[m[1]!];
		const files = m[2] ? fileSets[`${dir}/files.ts`]?.[m[2]] : undefined;
		if (m[2] && !files) throw new Error(`${path}: no files.ts entry ${m[2]}`);
		const output = new Function(`return (${m[3]});`)() as unknown;
		cases.push({
			where: `${path} (${m[1]})`,
			code: code as string,
			files,
			output: output as string
		});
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
		const results = runPrograms(cases.map((c) => ({ code: c.code, files: c.files })));
		cases.forEach((c, i) => {
			const r = results[i]!;
			const lastLine = r.error ? `${r.error.traceback.trimEnd().split('\n').at(-1)}\n` : '';
			const got = r.stdout + lastLine;
			// An answer may show only the output, or the output and the error's last line.
			expect([r.stdout, got], c.where).toContain(c.output);
		});
	});
});
