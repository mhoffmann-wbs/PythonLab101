// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs craft/else-finally-custom`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// check("4"): try block, else block, finally block. check("x"): int() raises in line 3, the ▶ jumps to
	// the except block, the else block is skipped, finally runs in both calls.
	order: {
		code: String.raw`def check(text):
    try:
        number = int(text)
    except ValueError:
        print("not a number")
    else:
        print("got", number)
    finally:
        print("done with", text)


check("4")
check("x")`
	}
} satisfies Record<string, TraceSpec>;
