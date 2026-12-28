// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs files-data/json`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// JSON text becomes a dict with a nested list; change it and write it back as text.
	recipe: {
		code: String.raw`import json

text = '{"dish": "Pancakes", "servings": 4, "items": ["flour", "milk"]}'
recipe = json.loads(text)
first = recipe["items"][0]
print(first)
recipe["servings"] = 6
recipe["items"].append("eggs")
count = len(recipe["items"])
print(json.dumps(recipe))`
	}
} satisfies Record<string, TraceSpec>;
