// The Python the module shows and runs. `class-vs-instance-vars.test.ts` runs it in .venv and pins
// the output the text describes.

export default {
	lookup: String.raw`class Dog:
    kind = "dog"

    def __init__(self, name):
        self.name = name


rex = Dog("Rex")
print(rex.kind)
print(vars(rex))
print("kind" in vars(rex))`,
	predict: String.raw`class Counter:
    total = 0

    def __init__(self):
        self.total += 1


a = Counter()
b = Counter()
print(a.total, b.total, Counter.total)`,
	fixed: String.raw`class Dog:
    def __init__(self, name):
        self.name = name
        self.tricks = []

    def learn(self, trick):
        self.tricks.append(trick)


a = Dog("Rex")
b = Dog("Luna")
a.learn("sit")
print(a.tricks, b.tricks)`
};
