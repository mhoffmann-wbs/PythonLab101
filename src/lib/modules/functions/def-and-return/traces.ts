// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs functions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A call gets its own frame with the parameters; `return` hands the value back and the frame goes.
	area: {
		code: String.raw`def area(width, height):
    result = width * height
    return result


room = area(4, 5)
print(room)`
	}
} satisfies Record<string, TraceSpec>;
