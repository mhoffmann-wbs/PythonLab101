// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs values`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// Every value as an object (heap: 'all'): each augmented assignment makes a new object and
	// moves `total` to it.
	total: {
		code: String.raw`total = 0
total += 5
total += 3
total *= 2
print(total)`,
		heap: 'all'
	}
} satisfies Record<string, TraceSpec>;
