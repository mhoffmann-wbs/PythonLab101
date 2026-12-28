import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { buildTraceFile, hasVenvPython, traceHashes, traceModules } from '#lib/python/testing.ts';
import { MAX_TRACE_STEPS, type TraceFile, type TraceSpec } from '#lib/python/traceTypes.ts';

// Every module's traces.generated.json matches its traces.ts and the current tracer. Fix a failure
// with `node scripts/gen_traces.mjs`.
const modules = traceModules();
const load = async (dir: string) => {
	const specs: Record<string, TraceSpec> = (
		await import(/* @vite-ignore */ pathToFileURL(resolve(dir, 'traces.ts')).href)
	).default;
	const path = join(dir, 'traces.generated.json');
	const file: TraceFile | null = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null;
	return { specs, file };
};

describe.skipIf(!modules.length)('generated traces', () => {
	it.each(modules)('%s: traces.generated.json is up to date', async (dir) => {
		const { specs, file } = await load(dir);
		expect(file, 'missing: run node scripts/gen_traces.mjs').not.toBeNull();
		const hashes = traceHashes(specs);
		expect(file!.tracer, 'harness.py or trace.py changed').toBe(hashes.tracer);
		expect(
			Object.fromEntries(Object.entries(file!.traces).map(([name, t]) => [name, t.spec]))
		).toEqual(hashes.specs);
	});

	it.each(modules)('%s: snippets stay within their step budget', async (dir) => {
		const { specs, file } = await load(dir);
		for (const [name, spec] of Object.entries(specs)) {
			expect(spec.maxSteps ?? MAX_TRACE_STEPS, name).toBeLessThanOrEqual(MAX_TRACE_STEPS);
			expect(file?.traces[name]?.truncated, `${name} reached its step budget`).toBe(false);
		}
	});

	it.skipIf(!hasVenvPython()).each(modules)(
		'%s: recording again gives the same traces',
		async (dir) => {
			const { specs, file } = await load(dir);
			expect(buildTraceFile(specs)).toEqual(file);
		}
	);
});
