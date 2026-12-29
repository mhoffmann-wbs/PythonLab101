// The memory step-through of the module. After a change, run
// `node scripts/gen_traces.mjs craft/raise-and-propagate`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';
import examples from './examples.ts';

export default {
	// Line 3 raises in check_age(); its frame goes away, then read_age()'s, and the exception
	// arrives in the Global frame, inside the try block (line 13). The print of line 13 never runs;
	// the arrow jumps to the except line (14).
	raise: { code: examples.raise }
} satisfies Record<string, TraceSpec>;
