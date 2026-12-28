// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs files-data/pathlib`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';
import files from './files.ts';

export default {
	// Add up the step counts in the .txt files of a folder, in a fixed order.
	total: {
		code: String.raw`from pathlib import Path

total = 0
for path in sorted(Path("logs").glob("*.txt")):
    text = path.read_text(encoding="utf-8")
    total = total + int(text)
print(total)`,
		files: files.steps
	}
} satisfies Record<string, TraceSpec>;
