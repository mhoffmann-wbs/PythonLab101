// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs functions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// The call stack grows with every call and shrinks with every return.
	factorial: {
		code: String.raw`def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)


print(factorial(4))`
	}
} satisfies Record<string, TraceSpec>;
