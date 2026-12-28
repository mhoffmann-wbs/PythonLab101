// The Python the module shows and runs. `random.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	basics: String.raw`import random

random.seed(7)
print(random.randint(1, 6), random.randint(1, 6), random.randint(1, 6))
print(random.random())
names = ["Ana", "Ben", "Cleo", "Dev"]
print(random.choice(names))
print(random.sample(names, 2))`,
	repeat: String.raw`import random

random.seed(7)
print(random.randint(1, 6), random.randint(1, 6), random.randint(1, 6))
random.seed(7)
print(random.randint(1, 6), random.randint(1, 6), random.randint(1, 6))`,
	predict: String.raw`import random

random.seed(5)
first = random.randint(1, 100)
random.seed(5)
second = random.randint(1, 100)
print(first == second)
drawn = random.sample(range(1, 50), 6)
print(len(drawn), len(set(drawn)))`
};
