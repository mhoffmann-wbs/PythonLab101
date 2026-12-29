// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs functional/map-filter`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// map calls to_celsius once per item; list() collects the results.
	convert: {
		code: String.raw`def to_celsius(f):
    return round((f - 32) * 5 / 9)


temps = [50, 68, 86]
celsius = list(map(to_celsius, temps))
print(celsius)`
	}
} satisfies Record<string, TraceSpec>;
