// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs lists/list-basics`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// One list object, two names for items of it, and a slice that is a new list.
	slice: {
		code: String.raw`shopping = ["milk", "eggs", "bread", "tea"]
first = shopping[0]
last = shopping[-1]
middle = shopping[1:3]
count = len(shopping)
print(first, last)
print(middle)
print(count)`
	}
} satisfies Record<string, TraceSpec>;
