// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs craft/own-modules`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';
import files from './files.ts';

export default {
	// `import prices` runs prices.py once (its print comes first) and binds the name `prices` to a
	// module object; `prices.VAT` and `prices.with_vat` look names up inside it.
	use: {
		code: String.raw`import prices

print("VAT:", prices.VAT)
gross = prices.with_vat(50)
print("Gross:", gross)`,
		files: files.prices
	}
} satisfies Record<string, TraceSpec>;
