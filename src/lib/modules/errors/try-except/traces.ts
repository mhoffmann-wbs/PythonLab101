// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs errors/try-except`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `two` is not a whole number: int() raises a ValueError in line 4, the rest of the try block
	// (line 5) is skipped, the ▶ jumps to the except block (line 7) and the program goes on in line 8.
	count: {
		code: String.raw`price = 2.5
text = input("How many cups? ")
try:
    count = int(text)
    print("Total:", price * count)
except ValueError:
    print("That is not a whole number.")
print("Thanks")`,
		stdin: 'two\n'
	}
} satisfies Record<string, TraceSpec>;
