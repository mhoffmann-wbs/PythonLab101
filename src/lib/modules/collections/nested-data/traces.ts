// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs collections/nested-data`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `record` is a second name for the first dict inside the list.
	records: {
		code: String.raw`books = [
    {"title": "Dune", "rating": 4},
    {"title": "Emma", "rating": 3},
]
print(books[1]["title"])
record = books[0]
record["rating"] = 5
print(books[0]["rating"])
total = 0
for book in books:
    total += book["rating"]
print(total)`
	}
} satisfies Record<string, TraceSpec>;
