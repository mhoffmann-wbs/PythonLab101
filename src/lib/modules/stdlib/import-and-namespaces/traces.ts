// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs stdlib/import-and-namespaces`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `import math` binds one name to a module object, `from math import sqrt` binds a function,
	// `import math as m` is a second name for the same module.
	imports: {
		code: String.raw`import math
from math import sqrt
import math as m

radius = 2
area = math.pi * radius**2
print(round(area, 2))
side = sqrt(25)
print(side)
print(m.sqrt(9), m is math)`
	}
} satisfies Record<string, TraceSpec>;
