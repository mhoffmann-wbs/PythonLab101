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
	},
	// `return low, high` hands back one tuple object; the call line unpacks it into two names.
	spread: {
		code: String.raw`def spread(numbers):
    low = min(numbers)
    high = max(numbers)
    return low, high


temps = [12, 17, 9, 14]
coldest, warmest = spread(temps)
print(coldest, warmest)`
	}
} satisfies Record<string, TraceSpec>;
