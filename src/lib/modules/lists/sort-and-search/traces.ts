// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs lists/sort-and-search`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// sorted() makes a new list; sort() changes the list in place and returns None.
	order: {
		code: String.raw`times = [12.8, 11.9, 13.4]
ranked = sorted(times)
print(times)
print(ranked)
same = times
result = times.sort()
print(same)
print(same[0])
print(result)`
	}
} satisfies Record<string, TraceSpec>;
