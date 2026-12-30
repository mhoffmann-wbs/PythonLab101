// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs values`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// Every value as an object (heap: 'all'): rebinding `price` moves the name to a new object,
	// and `total` keeps the value it got.
	total: {
		code: String.raw`price = 3
count = 2
total = price * count
price = 4
print(total)`,
		heap: 'all'
	},
	// Multiple assignment: the right side is worked out first, so the swap needs no third name and
	// makes no new objects; the two arrows just trade places.
	swap: {
		code: String.raw`left = "tea"
right = "coffee"
left, right = right, left
print(left, right)`,
		heap: 'all'
	}
} satisfies Record<string, TraceSpec>;
