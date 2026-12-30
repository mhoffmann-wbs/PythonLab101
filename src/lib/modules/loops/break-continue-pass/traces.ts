// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs loops`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `break` ends the loop in the middle of a round: the arrow jumps past the body.
	search: {
		code: String.raw`sentence = "tea time"
position = 0
for char in sentence:
    if char == " ":
        break
    position = position + 1
print("First space at position", position)`
	},
	// `while True:` with `break`: one input() line, read at the top of every round, until `done`.
	untilDone: {
		code: String.raw`total = 0
while True:
    line = input("Price or done: ")
    if line == "done":
        break
    total = total + int(line)
print("Total:", total)`,
		stdin: '4\n7\ndone\n'
	}
} satisfies Record<string, TraceSpec>;
