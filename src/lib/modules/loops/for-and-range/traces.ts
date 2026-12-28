// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs loops`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `number` is rebound in every round and keeps 3 after the loop.
	laps: {
		code: String.raw`for number in range(1, 4):
    print("Lap", number)
print("Finished, last lap was", number)`
	}
} satisfies Record<string, TraceSpec>;
