// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs loops`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A loop inside a loop: for every round of the outer loop, the inner loop runs all its rounds.
	table: {
		code: String.raw`for row in range(1, 3):
    for col in range(1, 4):
        print(row * col, end=" ")
    print()`
	}
} satisfies Record<string, TraceSpec>;
