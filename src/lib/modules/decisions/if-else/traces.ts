// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs decisions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// stock > 0 is False: the ▶ jumps over the if block (line 3) into the else block (line 5).
	stock: {
		code: String.raw`stock = 0
if stock > 0:
    print("In stock")
else:
    print("Sold out")
print("Thank you")`
	}
} satisfies Record<string, TraceSpec>;
