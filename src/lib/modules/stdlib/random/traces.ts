// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs stdlib/random`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `queue` is a second name for the list `names`; shuffle reorders that one list.
	raffle: {
		code: String.raw`import random

random.seed(7)
names = ["Ana", "Ben", "Cleo", "Dev"]
queue = names
result = random.shuffle(names)
print(result)
print(queue)
winner = random.choice(queue)
print(winner)`
	}
} satisfies Record<string, TraceSpec>;
