// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs collections/dict-iteration`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `counts` grows by one key per new fruit and one value goes up for every repeat.
	counting: {
		code: String.raw`votes = ["apple", "banana", "apple", "cherry", "apple"]
counts = {}
for vote in votes:
    counts[vote] = counts.get(vote, 0) + 1
print(counts)`
	}
} satisfies Record<string, TraceSpec>;
