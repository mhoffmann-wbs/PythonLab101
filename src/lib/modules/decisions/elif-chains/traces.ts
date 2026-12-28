// The memory step-throughs of the module. After a change, run `node scripts/gen_traces.mjs decisions`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// 74: the first two conditions are False, the third is True; its block runs and the rest is skipped.
	grade: {
		code: String.raw`score = 74
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"
print("Grade:", grade)`
	}
} satisfies Record<string, TraceSpec>;
