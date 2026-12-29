// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs functional/closures`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// The frame of make_counter is gone after the return; the function step keeps the cell for count.
	counter: {
		code: String.raw`def make_counter():
    count = 0

    def step():
        nonlocal count
        count += 1
        return count

    return step


tick = make_counter()
print(tick())
print(tick())`
	}
} satisfies Record<string, TraceSpec>;
