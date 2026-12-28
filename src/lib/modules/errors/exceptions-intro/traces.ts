// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs errors/exceptions-intro`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// The exception starts in `average`, passes `report` and ends the program.
	average: {
		code: String.raw`def average(values):
    total = sum(values)
    return total / len(values)


def report(values):
    print("Scores:", values)
    print("Average:", average(values))
    print("Report done")


scores = []
report(scores)
print("The end")`
	}
} satisfies Record<string, TraceSpec>;
