// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs lists/list-comprehensions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// The loop version: the list grows one append at a time.
	loop: {
		code: String.raw`prices = [20, 5, 12, 8]
cheap = []
for price in prices:
    if price < 10:
        cheap.append(price)
print(cheap)`
	},
	// The comprehension: the same result, but the list shows up in one step.
	comprehension: {
		code: String.raw`prices = [20, 5, 12, 8]
cheap = [price for price in prices if price < 10]
print(cheap)`
	}
} satisfies Record<string, TraceSpec>;
