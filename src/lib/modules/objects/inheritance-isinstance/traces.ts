// The memory step-through of the module. After a change, run `node scripts/gen_traces.mjs objects/inheritance-isinstance`.
import type { TraceSpec } from '#lib/python/traceTypes.ts';

export default {
	// A Square is set up through super().__init__; describe() is inherited, area() is overridden.
	square: {
		code: String.raw`class Shape:
    def __init__(self, name):
        self.name = name

    def area(self):
        return 0

    def describe(self):
        return "a " + self.name


class Square(Shape):
    def __init__(self, side):
        super().__init__("square")
        self.side = side

    def area(self):
        return self.side * self.side


sq = Square(3)
print(sq.describe())
print(sq.area())`
	}
} satisfies Record<string, TraceSpec>;
