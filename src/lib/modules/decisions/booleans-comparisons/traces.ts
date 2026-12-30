// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs decisions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A comparison is an expression: it gives a value, and `ok` points to it.
	ok: {
		code: String.raw`height = 150
minimum = 140
ok = height >= minimum
print(ok)`
	},
	// `is` asks about objects, `==` about values: `b` is a second object 1000 (made at run time by
	// int(), so CPython does not reuse the first), `c` the same object as `a`.
	same: {
		code: String.raw`a = 1000
b = int("1000")
c = a
print(a == b, a is b)
print(a is c)`,
		heap: 'all'
	}
} satisfies Record<string, TraceSpec>;
