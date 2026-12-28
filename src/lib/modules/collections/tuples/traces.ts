// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs collections/tuples`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `next_day` is a new tuple; `date` is untouched. The last lines swap two names.
	record: {
		code: String.raw`date = (2026, 12, 28)
year, month, day = date
next_day = (year, month, day + 1)
print(next_day)
a = 1
b = 2
a, b = b, a
print(a, b)`
	}
} satisfies Record<string, TraceSpec>;
