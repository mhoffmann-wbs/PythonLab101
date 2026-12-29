// The Python the module shows and runs. `lambda-and-key.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	passing: String.raw`words = ["pear", "Fig", "apple", "kiwi"]
print(sorted(words))
print(sorted(words, key=len))
print(sorted(words, key=str.lower))`,
	brackets: String.raw`words = ["pear", "Fig", "apple", "kiwi"]
print(sorted(words, key=len()))`,
	pairs: String.raw`pairs = [("pear", 3), ("fig", 1), ("kiwi", 2)]
print(sorted(pairs, key=lambda pair: pair[1]))
print(sorted(pairs, key=lambda pair: pair[1], reverse=True))`,
	dicts: String.raw`scores = {"Ana": 12, "Ben": 30, "Cy": 21}
ranking = sorted(scores.items(), key=lambda item: item[1], reverse=True)
print(ranking)

people = [
    {"name": "Dana", "age": 31, "city": "Oslo"},
    {"name": "Eli", "age": 24, "city": "Bern"},
    {"name": "Finn", "age": 45, "city": "Oslo"},
    {"name": "Gia", "age": 24, "city": "Oslo"},
]
print(max(people, key=lambda p: p["age"])["name"])
print(min(people, key=lambda p: p["age"])["name"])
by_city = sorted(people, key=lambda p: (p["city"], p["name"]))
print([p["name"] for p in by_city])`,
	predict: String.raw`names = ["Bo", "Ada", "Cy"]
print(sorted(names, key=len))
print(max(names, key=lambda name: name[-1]))`
};
