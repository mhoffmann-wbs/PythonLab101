// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs functional/generators`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A generator is made, paused at each yield and finished by the for loop.
	countdown: {
		code: String.raw`def countdown(n):
    while n > 0:
        yield n
        n -= 1


g = countdown(3)
print(next(g))
print(next(g))
for rest in g:
    print(rest)`
	}
} satisfies Record<string, TraceSpec>;
