// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs loops`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `break` ends the loop in the middle of a round: the arrow jumps past the body.
	search: {
		code: String.raw`sentence = "tea time"
position = 0
for char in sentence:
    if char == " ":
        break
    position = position + 1
print("First space at position", position)`
	}
} satisfies Record<string, TraceSpec>;
