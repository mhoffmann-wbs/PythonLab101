// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs errors/defensive-input`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';

export default {
	// One bad answer ("abc"), then a good one: the loop runs twice.
	order: { code: examples.order, stdin: 'abc\n3\n' }
} satisfies Record<string, TraceSpec>;
