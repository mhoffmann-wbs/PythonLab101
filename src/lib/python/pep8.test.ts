import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { hasVenvPython } from './testing.ts';

// All Python in the app follows PEP 8 (pycodestyle in .venv): every snippet a module shows
// (examples.ts, traces.ts) and the app's own .py files. A snippet that has to break a rule on
// purpose goes in ALLOWED with the reason.
const ALLOWED: Record<string, string> = {
	'start/reading-error-messages/syntax': 'a deliberate SyntaxError (`3 +)`) the text explains',
	'values/literals-and-types/quotes': "a deliberate SyntaxError (`'It's'`) the text explains",
	'decisions/if-else/noIndent': 'a deliberate IndentationError the text explains',
	'decisions/if-else/noColon': 'a deliberate SyntaxError (missing colon) the text explains'
};

const snippetFiles = import.meta.glob<Record<string, unknown>>(
	'../modules/*/*/{examples,traces}.ts',
	{ eager: true, import: 'default' }
);

function snippets(): Record<string, string> {
	const out: Record<string, string> = {};
	for (const [path, mod] of Object.entries(snippetFiles)) {
		const [, , chapter, slug] = path.split('/');
		for (const [name, value] of Object.entries(mod)) {
			const code = typeof value === 'string' ? value : (value as { code?: unknown }).code;
			if (typeof code === 'string') out[`${chapter}/${slug}/${name}`] = code;
		}
	}
	return out;
}

const python = resolve('.venv/bin/python');
const hasPycodestyle = () => {
	if (!hasVenvPython()) return false;
	try {
		execFileSync(python, ['-c', 'import pycodestyle']);
		return true;
	} catch {
		return false;
	}
};

/** pycodestyle's findings for the files, '' when they are clean. */
function pycodestyle(args: string[]): string {
	try {
		execFileSync(python, ['-m', 'pycodestyle', ...args], { encoding: 'utf8' });
		return '';
	} catch (e) {
		const err = e as { stdout?: string; status?: number };
		if (err.status === undefined) throw e;
		return err.stdout ?? '';
	}
}

describe.skipIf(!hasPycodestyle())('PEP 8', () => {
	it('every snippet a module shows', () => {
		const dir = mkdtempSync(join(tmpdir(), 'pythonlab-pep8-'));
		try {
			const files: string[] = [];
			for (const [key, code] of Object.entries(snippets())) {
				if (key in ALLOWED) continue;
				const file = join(dir, `${key.replaceAll('/', '__')}.py`);
				writeFileSync(file, code.endsWith('\n') ? code : `${code}\n`);
				files.push(file);
			}
			expect(files.length).toBeGreaterThan(0);
			expect(pycodestyle(files).replaceAll(`${dir}/`, '').replaceAll('__', '/')).toBe('');
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	});

	it('the app’s own .py files (docstrings and comments up to 72 characters)', () => {
		const dir = resolve('src/lib/python');
		const files = readdirSync(dir)
			.filter((f) => f.endsWith('.py'))
			.map((f) => join(dir, f));
		expect(pycodestyle(['--max-doc-length=72', ...files])).toBe('');
	});
});
