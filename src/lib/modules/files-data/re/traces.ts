// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs files-data/re`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// Pull the delivery time out of each log line; a line without one gives None.
	log: {
		code: String.raw`import re

lines = ["milk at 08:15", "no delivery", "eggs at 10:40"]
times = []
for line in lines:
    match = re.search(r"at (\d+:\d+)", line)
    if match:
        times.append(match.group(1))
print(times)`
	}
} satisfies Record<string, TraceSpec>;
