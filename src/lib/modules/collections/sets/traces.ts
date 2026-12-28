// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs collections/sets`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// Small ints only: the order of a set of strings can differ between CPython and the browser.
	tickets: {
		code: String.raw`monday = {1, 2, 3}
tuesday = {3, 4, 4}
both = monday | tuesday
common = monday & tuesday
monday.add(2)
monday.discard(1)
print(both)
print(common)
print(monday)`
	}
} satisfies Record<string, TraceSpec>;
