// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs collections/dict-basics`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `shop` is a second name for the dictionary `stock`.
	stock: {
		code: String.raw`stock = {"tea": 5, "cake": 2}
shop = stock
count = stock["tea"]
stock["tea"] = count - 1
shop["scone"] = 7
print(stock)
del stock["cake"]
print(shop.get("cake"), shop["tea"])
print(len(shop), "tea" in shop)`
	}
} satisfies Record<string, TraceSpec>;
