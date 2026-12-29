// The Python the module shows and runs. `map-filter.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	convert: String.raw`def to_celsius(f):
    return round((f - 32) * 5 / 9)


temps = [50, 68, 86]
celsius = list(map(to_celsius, temps))
print(celsius)`,
	named: String.raw`parts = "4 8 15".split()
numbers = list(map(int, parts))
print(numbers)

names = ["  ada ", "bob  "]
print(list(map(str.strip, names)))`,
	warm: String.raw`temps = [18, 25, 31, 12]
warm = list(filter(lambda t: t > 20, temps))
print(warm)`,
	iterator: String.raw`numbers = map(int, ["1", "2", "3"])
print(next(numbers))
print(next(numbers))
print(list(numbers))
print(list(numbers))`,
	predict: String.raw`doubled = map(lambda n: n * 2, [1, 2, 3])
print(list(doubled))
print(list(doubled))`,
	comprehension: String.raw`parts = ["4", "8", "15"]
temps = [18, 25, 31, 12]
print([int(s) for s in parts])
print([t for t in temps if t > 20])`,
	truthy: String.raw`names = ["ada", "", "bob", ""]
print(list(filter(None, names)))`,
	anyAll: String.raw`words = ["go", "42", "stop"]
print(any(map(str.isdigit, words)))
print(all(map(str.isdigit, words)))
print(any([]))
print(all([]))`,
	shortCircuit: String.raw`def is_big(n):
    print("checking", n)
    return n > 10


print(any(map(is_big, [3, 20, 7])))`,
	printMap: String.raw`print(map(int, ["1", "2"]))`,
	noSplit: String.raw`print(list(map(int, "4 8")))`,
	parens: String.raw`def to_celsius(f):
    return round((f - 32) * 5 / 9)


print(list(map(to_celsius(), [50, 68])))`
};
