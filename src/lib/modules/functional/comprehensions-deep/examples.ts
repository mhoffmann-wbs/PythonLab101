// The Python the module shows and runs. `comprehensions-deep.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	sale: String.raw`prices = {"tea": 4, "coffee": 6, "cake": 5}
sale = {name: price - 1 for name, price in prices.items()}
print(sale)
print(prices)`,
	lengths: String.raw`names = ["Ada", "Grace", "Linus"]
print({name: len(name) for name in names})`,
	letters: String.raw`words = ["Apple", "avocado", "Banana", "apple", "banana"]
print(sorted({word.lower() for word in words}))
print(sorted({word[0].lower() for word in words}))
print(type({}), type(set()))`,
	labels: String.raw`nums = [1, 2, 3, 4, 5]
print(["even" if n % 2 == 0 else "odd" for n in nums])
print([n for n in nums if n % 2 == 0])`,
	predictLabels: String.raw`nums = [3, 8, 5]
print([n * 10 if n > 4 else 0 for n in nums])
print([n * 10 for n in nums if n > 4])`,
	flatten: String.raw`grid = [[1, 2, 3], [4, 5], [6]]
flat = []
for row in grid:
    for x in row:
        flat.append(x)
print(flat)
print([x for row in grid for x in row])`,
	inside: String.raw`nums = [1, 2, 3]
doubled = [n * 2 for n in nums]
print(doubled)
print(n)`,
	genexp: String.raw`nums = [1, 2, 3, 4, 5]
print(sum(n * n for n in nums))`
};
