// The memory step-throughs of the module. After a change, run
// `node scripts/gen_traces.mjs objects/class-vs-instance-vars`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// `kind` and `count` live on the class; assigning `b.kind` shadows `kind` on one instance.
	shadow: {
		code: String.raw`class Dog:
    kind = "dog"
    count = 0

    def __init__(self, name):
        self.name = name
        Dog.count += 1


a = Dog("Rex")
b = Dog("Luna")
b.kind = "wolf"
print(a.kind, b.kind)
Dog.kind = "pet"
print(a.kind, b.kind)
print(Dog.count)`
	},
	// `tricks` is one list on the class, shared by every Dog.
	shared: {
		code: String.raw`class Dog:
    tricks = []

    def __init__(self, name):
        self.name = name

    def learn(self, trick):
        self.tricks.append(trick)


a = Dog("Rex")
b = Dog("Luna")
a.learn("sit")
print(b.tricks)`
	}
} satisfies Record<string, TraceSpec>;
