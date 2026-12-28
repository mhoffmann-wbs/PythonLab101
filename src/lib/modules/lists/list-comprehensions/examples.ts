// The Python the module shows and runs. `list-comprehensions.test.ts` runs it in .venv and pins
// the output the text describes.

export default {
	loop: String.raw`prices = [20, 5, 12, 8]
with_tax = []
for price in prices:
    with_tax.append(price * 1.5)
print(with_tax)`,
	comprehension: String.raw`prices = [20, 5, 12, 8]
with_tax = [price * 1.5 for price in prices]
print(with_tax)`,
	filtered: String.raw`prices = [20, 5, 12, 8]
cheap = [price for price in prices if price < 10]
print(cheap)`,
	loopFiltered: String.raw`prices = [20, 5, 12, 8]
cheap = []
for price in prices:
    if price < 10:
        cheap.append(price)
print(cheap)`,
	predict: String.raw`prices = [20, 5, 12, 8]
doubled = [price * 2 for price in prices if price > 8]
print(doubled)`,
	printing: String.raw`prices = [20, 5, 12, 8]
for price in prices:
    print(f"Price: {price}")`
};
