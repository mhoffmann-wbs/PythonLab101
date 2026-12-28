// Checks that every Python docs page the app links exists and has the anchor the link names
// (needs the network; not part of CI). Run it after adding names to src/lib/docs/python.ts:
//   node scripts/check_doc_links.mjs

import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/lib/docs/python.ts', import.meta.url), 'utf8');
const base = source.match(/PYTHON_DOCS = '([^']+)'/)[1];
const block = source.match(/pythonDocs = \{([\s\S]*?)\} as const/)[1];
const paths = [...block.matchAll(/\[\s*'([^']+)',/g)].map((m) => m[1]);

const pages = new Map();
let failed = 0;
for (const path of paths) {
	const [page, anchor] = path.split('#');
	if (!pages.has(page)) {
		const res = await fetch(base + page, { redirect: 'follow' });
		pages.set(page, res.ok ? await res.text() : null);
		if (!res.ok) console.log(`${res.status} ${base}${page}`);
	}
	const html = pages.get(page);
	if (html === null) failed++;
	else if (anchor && !html.includes(`id="${anchor}"`)) {
		failed++;
		console.log(`missing anchor #${anchor} on ${base}${page}`);
	}
}
console.log(`${paths.length - failed} ok, ${failed} broken`);
process.exit(failed ? 1 : 0);
