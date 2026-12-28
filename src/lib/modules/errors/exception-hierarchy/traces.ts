// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs errors/exception-hierarchy`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// One `except LookupError` catches a KeyError and then an IndexError.
	lookups: {
		code: String.raw`prices = {"tea": 2.5}
names = ["tea"]
try:
    print(prices["coffee"])
except LookupError as error:
    print("caught", type(error).__name__)
try:
    print(names[3])
except LookupError as error:
    print("caught", type(error).__name__)`
	}
} satisfies Record<string, TraceSpec>;
