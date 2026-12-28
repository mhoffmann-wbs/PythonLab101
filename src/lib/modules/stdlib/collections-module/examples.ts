// The Python the module shows and runs. `collections-module.test.ts` runs it in .venv and pins the
// output the text describes. The side-by-side count is in `traces.ts`.

export default {
	count: String.raw`from collections import Counter

sentence = "the cat and the dog and the bird"
words = sentence.split()

counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts)

tally = Counter(words)
print(tally)
print(tally.most_common(2))
print(tally["fish"])
print(tally)`,
	more: String.raw`from collections import Counter

print(Counter("banana"))
print(Counter(["a", "b", "b", "a", "c"]).most_common())
print(Counter(["a", "b"]) + Counter(["b", "c"]))`,
	group: String.raw`from collections import defaultdict

names = ["Ana", "Ben", "Alex", "Bea", "Cleo"]
groups = defaultdict(list)
for name in names:
    groups[name[0]].append(name)
print(groups)
print(groups["Z"])
print(len(groups))`,
	record: String.raw`from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(2, 3)
print(p)
print(p.x, p[1])
x, y = p
print(x + y)
print(len(p), 3 in p)`,
	predict: String.raw`from collections import Counter

votes = ["red", "blue", "red", "green", "blue", "red"]
tally = Counter(votes)
print(tally.most_common(1))
print(tally["green"], tally["pink"])`
};
