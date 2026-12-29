// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs functional/comprehensions-deep`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A dict comprehension: the new dict shows up in one step; the old one is not changed.
	sale: {
		code: String.raw`prices = {"tea": 4, "coffee": 6, "cake": 5}
sale = {name: price - 1 for name, price in prices.items()}
print(sale)`
	}
} satisfies Record<string, TraceSpec>;
