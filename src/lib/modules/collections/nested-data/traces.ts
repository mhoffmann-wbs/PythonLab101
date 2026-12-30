// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs collections/nested-data`.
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
	},
	// Grouping: a new empty list the first time a city turns up, then append to the list of that city.
	grouping: {
		code: String.raw`people = [
    {"name": "Ann", "city": "Oslo"},
    {"name": "Bo", "city": "Rome"},
    {"name": "Cy", "city": "Oslo"},
]
by_city = {}
for person in people:
    city = person["city"]
    if city not in by_city:
        by_city[city] = []
    by_city[city].append(person["name"])
print(by_city)`
	}
} satisfies Record<string, TraceSpec>;
