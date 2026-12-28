// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs functions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// The default list is made once, when `def` runs, and lives on the function object.
	trap: {
		code: String.raw`def add(item, items=[]):
    items.append(item)
    return items


first = add("a")
second = add("b")
print(second)`
	}
} satisfies Record<string, TraceSpec>;
