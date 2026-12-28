import { describe, expect, it } from 'vitest';
import { langs } from '#lib/i18n/langs.ts';
import { importedModules, pythonDocs } from '#lib/docs/python.ts';
import { chapters } from './chapters.ts';
import { loadContent, modules } from './registry.ts';

// Every string in a module's examples.ts / traces.ts is Python code the module shows.
const snippetFiles = import.meta.glob<Record<string, unknown>>('./*/*/{examples,traces}.ts', {
	eager: true
});
const contentSources = import.meta.glob<string>('./*/*/content.*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});
/** Standard library modules the app's code may import; each needs a `lib:<name>` doc entry. */
const STDLIB = new Set([
	'math',
	'random',
	'datetime',
	'json',
	'csv',
	'pathlib',
	'collections',
	're',
	'sys',
	'os',
	'time',
	'itertools',
	'functools',
	'string',
	'statistics',
	'platform',
	'unittest',
	'dataclasses',
	'typing'
]);

function strings(value: unknown): string[] {
	if (typeof value === 'string') return [value];
	if (typeof value === 'function') return [];
	if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
	return [];
}

describe('module registry', () => {
	it('has unique chapter ids numbered 0..n-1', () => {
		expect(new Set(chapters.map((c) => c.id)).size).toBe(chapters.length);
		expect(chapters.map((c) => c.number)).toEqual(chapters.map((_, i) => i));
	});

	it('finds at least one module', () => {
		expect(modules.length).toBeGreaterThan(0);
	});

	it('has content in every language for every module', async () => {
		for (const m of modules) {
			for (const lang of langs) {
				await expect(loadContent(m, lang)).resolves.toBeTruthy();
			}
		}
	}, 60_000); // compiles every module; slow on CI

	it('links the Python docs of every standard library module a module’s code imports', () => {
		const missing: string[] = [];
		const libs = new Set(Object.keys(pythonDocs).filter((d) => d.startsWith('lib:')));
		for (const m of modules) {
			expect(m.docs.length, `${m.chapter}/${m.slug} has no docs`).toBeGreaterThan(0);
			const code = Object.entries(snippetFiles)
				.filter(([path]) => path.startsWith(`./${m.chapter}/${m.slug}/`))
				.flatMap(([, mod]) => strings(mod));
			const documented = new Set<string>(m.docs);
			for (const name of new Set(code.flatMap(importedModules))) {
				const doc = `lib:${name}`;
				// Third-party packages (numpy, pandas, …) have no docs.python.org page.
				if (libs.has(doc) || STDLIB.has(name)) {
					if (!documented.has(doc)) missing.push(`${m.chapter}/${m.slug} imports ${name}`);
				}
			}
		}
		// All at once, so one run lists every missing link.
		expect(missing, 'imports without a docs link').toEqual([]);
	});

	it('never starts a content line with an inline DocLink (mdsvex would break the paragraph there)', () => {
		for (const [path, text] of Object.entries(contentSources)) {
			const bad = text.split('\n').filter((line) => /^\s*(?:[-*] |\d+\. )?<DocLink/.test(line));
			expect(bad, path).toEqual([]);
		}
	});
});
