// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs functions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// Two frames, each with its own `total`: the assignment inside the function is local.
	shadow: {
		code: String.raw`total = 10


def double(number):
    total = number * 2
    return total


answer = double(4)
print(answer, total)`
	}
} satisfies Record<string, TraceSpec>;
