// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs values`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// input() gives text: `age` holds '36' (with quotes), int(age) + 1 the number 37.
	age: {
		code: String.raw`name = input("Your name? ")
age = input("Your age? ")
next_year = int(age) + 1
print(name, "will be", next_year, "next year")`,
		stdin: 'Ada\n36\n'
	}
} satisfies Record<string, TraceSpec>;
