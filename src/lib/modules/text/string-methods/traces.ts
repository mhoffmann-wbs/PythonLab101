// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs text/string-methods`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// Every value as an object (heap: 'all'): upper() and lower() make new strings and leave `raw`
	// alone; the chain strip().lower() makes two, and only the last one gets a name.
	clean: {
		code: String.raw`raw = input("Continue? ")
shout = raw.upper()
raw.lower()
print(repr(raw))
clean = raw.strip().lower()
print(repr(clean))`,
		heap: 'all',
		stdin: '  Yes \n'
	}
} satisfies Record<string, TraceSpec>;
