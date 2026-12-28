// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs text/string-basics`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// Every value as an object (heap: 'all'): "changing" a string builds a new one, and `old` still
	// points to the first.
	greeting: {
		code: String.raw`greeting = "hello"
old = greeting
first = greeting[0]
greeting = "J" + greeting[1:]
print(greeting, old)
last = greeting[-1]
size = len(greeting)
ends = first + last
print(ends, size)`,
		heap: 'all'
	}
} satisfies Record<string, TraceSpec>;
