// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs lists/nested-lists`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `[row] * 3` repeats the reference: three slots, one row.
	trap: {
		code: String.raw`board = [[0] * 3] * 3
board[0][0] = 1
print(board)`
	},
	// A new row is made in every round of the loop.
	fixed: {
		code: String.raw`board = []
for _ in range(3):
    row = [0] * 3
    board.append(row)
board[0][0] = 1
print(board)`
	}
} satisfies Record<string, TraceSpec>;
