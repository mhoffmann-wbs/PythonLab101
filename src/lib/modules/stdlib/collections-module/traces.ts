// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs stdlib/collections-module`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// The hand-written count and `Counter` side by side.
	words: {
		code: String.raw`from collections import Counter

words = "tea cake tea".split()
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts)
tally = Counter(words)
print(tally)
print(tally["milk"])`
	}
} satisfies Record<string, TraceSpec>;
