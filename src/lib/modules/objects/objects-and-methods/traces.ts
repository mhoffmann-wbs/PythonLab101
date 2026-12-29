// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs objects/objects-and-methods`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A str method returns a new string, a list method changes the list; a method without
	// parentheses is a bound method object that remembers its string.
	methods: {
		code: String.raw`word = "python"
loud = word.upper()
print(word, loud)
numbers = [3, 1, 2]
numbers.append(0)
result = numbers.sort()
shout = word.upper
text = shout()
print(text, numbers, result)`
	}
} satisfies Record<string, TraceSpec>;
