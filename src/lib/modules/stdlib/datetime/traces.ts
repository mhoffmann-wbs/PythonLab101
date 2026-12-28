// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs stdlib/datetime`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A loan due date: a date plus a timedelta is a date, a date minus a date is a timedelta.
	loan: {
		code: String.raw`from datetime import date, timedelta

borrowed = date(2026, 12, 28)
loan = timedelta(days=21)
due = borrowed + loan
print(due)
today = date(2027, 1, 4)
left = due - today
print(left.days)
print(today < due)`
	}
} satisfies Record<string, TraceSpec>;
