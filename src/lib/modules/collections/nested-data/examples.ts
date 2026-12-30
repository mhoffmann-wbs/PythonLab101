// The Python the module shows and runs. `nested-data.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	books: String.raw`books = [
    {"title": "Dune", "year": 1965, "rating": 4},
    {"title": "Emma", "year": 1815, "rating": 3},
    {"title": "Ulysses", "year": 1922, "rating": 5},
]
print(books[1]["title"])
for book in books:
    print(book["title"], book["year"])
good = [book["title"] for book in books if book["rating"] >= 4]
print(good)
total = 0
for book in books:
    total += book["rating"]
print(total)
print(total / len(books))`,
	groups: String.raw`groups = {"a": ["Ann", "Bo"], "b": ["Cy"]}
groups["a"].append("Di")
print(groups)
print(len(groups["a"]))
print(groups["b"][0])`,
	predict: String.raw`rows = [{"n": 1}, {"n": 2}]
for row in rows:
    row["n"] = row["n"] * 10
print(rows)`,
	grouping: String.raw`people = [
    {"name": "Ann", "city": "Oslo"},
    {"name": "Bo", "city": "Rome"},
    {"name": "Cy", "city": "Oslo"},
]
by_city = {}
for person in people:
    city = person["city"]
    if city not in by_city:
        by_city[city] = []
    by_city[city].append(person["name"])
print(by_city)
for city, names in by_city.items():
    print(city, len(names), names)`
};
