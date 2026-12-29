// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs functional/lambda-and-key`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// sorted calls the lambda once per item and sorts by the results.
	key: {
		code: String.raw`pairs = [("pear", 3), ("fig", 1), ("kiwi", 2)]
by_count = sorted(pairs, key=lambda pair: pair[1])
print(by_count)`
	}
} satisfies Record<string, TraceSpec>;
