// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs loops`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// Small values are drawn next to their names: `savings` and `months` change in every round, and
	// the arrow of the next line jumps back up to `while`.
	savings: {
		code: String.raw`savings = 10
months = 0
while savings < 100:
    savings = savings * 2
    months = months + 1
    print("Month", months, "->", savings)
print("Reached", savings, "after", months, "months")`
	}
} satisfies Record<string, TraceSpec>;
