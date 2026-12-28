// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs files-data/csv`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';
import files from './files.ts';

export default {
	// Every row is a new dict of strings; int() turns one of them into a number.
	total: {
		code: String.raw`import csv

total = 0
with open("sales.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        kilos = int(row["kilos"])
        total = total + kilos
print(total)`,
		files: files.sales
	}
} satisfies Record<string, TraceSpec>;
