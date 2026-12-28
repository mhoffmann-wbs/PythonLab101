// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs loops`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// break: the else part is skipped.
	composite: {
		code: String.raw`number = 9
for divisor in range(2, number):
    if number % divisor == 0:
        print(number, "is divisible by", divisor)
        break
else:
    print(number, "is prime")`
	},
	// No break: the loop runs out of numbers and the else part runs.
	prime: {
		code: String.raw`number = 5
for divisor in range(2, number):
    if number % divisor == 0:
        print(number, "is divisible by", divisor)
        break
else:
    print(number, "is prime")`
	}
} satisfies Record<string, TraceSpec>;
