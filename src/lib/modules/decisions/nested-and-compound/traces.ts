// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs decisions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// Adult, but no ID: the outer if is True, the inner if is False, so the inner else runs.
	nested: {
		code: String.raw`age = 20
has_id = False
if age >= 18:
    if has_id:
        print("Welcome")
    else:
        print("Show your ID")
else:
    print("Too young")`
	}
} satisfies Record<string, TraceSpec>;
