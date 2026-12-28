// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs decisions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A comparison is an expression: it gives a value, and `ok` points to it.
	ok: {
		code: String.raw`height = 150
minimum = 140
ok = height >= minimum
print(ok)`
	}
} satisfies Record<string, TraceSpec>;
