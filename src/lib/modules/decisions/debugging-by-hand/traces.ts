// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs decisions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// The buggy program: an order of exactly 50 should ship free, but `>` is False for 50.
	shipping: {
		code: String.raw`total = 30 + 20
if total > 50:
    shipping = 0
else:
    shipping = 5
print("Shipping:", shipping)`
	}
} satisfies Record<string, TraceSpec>;
