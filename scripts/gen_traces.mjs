// Records the memory step-throughs of every module's traces.ts in .venv (CPython 3.14, the version
// Pyodide runs) and writes traces.generated.json next to it, so step-throughs show without
// Pyodide. Run it after changing a traces.ts, harness.py or trace.py; src/lib/modules/traces.test.ts
// fails while a file is stale.
//
//   node scripts/gen_traces.mjs            # all modules
//   node scripts/gen_traces.mjs values     # only module folders whose path contains "values"
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildTraceFile, hasVenvPython, traceModules } from '../src/lib/python/testing.ts';

if (!hasVenvPython()) {
	console.error('Needs .venv with Python 3.14 (see CLAUDE.md).');
	process.exit(1);
}
const filter = process.argv[2] ?? '';
for (const dir of traceModules().filter((d) => d.includes(filter))) {
	const { default: specs } = await import(pathToFileURL(resolve(dir, 'traces.ts')).href);
	const file = buildTraceFile(specs);
	writeFileSync(join(dir, 'traces.generated.json'), JSON.stringify(file, null, '\t') + '\n');
	const summary = Object.entries(file.traces).map(([name, t]) => {
		const flags = [t.truncated && 'TRUNCATED', t.error && t.error.type].filter(Boolean);
		return `${name} ${t.steps.length}${flags.length ? ` (${flags.join(', ')})` : ''}`;
	});
	console.log(`${dir}: ${summary.join(', ')}`);
}
