// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs files-data/text-files`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';
import files from './files.ts';

export default {
	// Reading a file line by line: each line is a new str, strip cuts the newline, with closes the file.
	lines: {
		code: String.raw`items = []
with open("shopping.txt", encoding="utf-8") as f:
    for line in f:
        items.append(line.strip())
print(items)
print(f.closed)`,
		files: files.shopping
	}
} satisfies Record<string, TraceSpec>;
