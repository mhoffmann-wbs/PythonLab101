// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs stdlib/math`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `math` is a name for a module; `distance` uses it from inside its own frame.
	distance: {
		code: String.raw`import math


def distance(a, b):
    dx = b[0] - a[0]
    dy = b[1] - a[1]
    return math.sqrt(dx**2 + dy**2)


home = (1, 2)
cafe = (4, 6)
walk = distance(home, cafe)
print(walk)
print(math.hypot(3, 4))`
	}
} satisfies Record<string, TraceSpec>;
