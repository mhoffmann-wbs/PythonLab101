// The Python the module shows and runs. `sets.test.ts` runs it in .venv and pins the output the text
// describes.

export default {
	guests: String.raw`monday = {"Ada", "Ben", "Cleo"}
tuesday = {"Cleo", "Dan", "Ada", "Ada"}
print(sorted(monday | tuesday))
print(sorted(monday & tuesday))
print(sorted(monday - tuesday))
print(sorted(tuesday - monday))
print(len(tuesday))`,
	basics: String.raw`numbers = [3, 1, 3, 2, 1]
unique = set(numbers)
print(unique)
print(len(unique))
unique.add(5)
unique.add(2)
print(unique)
unique.discard(9)
unique.remove(3)
print(unique)
print(2 in unique)
empty = set()
print(empty)
print(type({}))`,
	predict: String.raw`a = {1, 2, 3}
b = {2, 3, 4}
print(a & b)
print(a - b)
print(a | b)`
};
