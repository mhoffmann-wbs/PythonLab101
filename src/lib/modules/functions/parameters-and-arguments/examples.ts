// The Python the module shows and runs. `parameters-and-arguments.test.ts` runs it in .venv and pins
// the output the text describes.

export default {
	describe: String.raw`def describe(item, quantity=1, unit="cup"):
    return f"{quantity} {unit} of {item}"


print(describe("tea"))
print(describe("flour", 2, "kg"))
print(describe("milk", unit="litre"))`,
	predict: String.raw`def add(item, items=[]):
    items.append(item)
    return items


print(add("x"))
print(add("y"))`,
	fixed: String.raw`def add(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items


print(add("x"))
print(add("y"))`,
	documented: String.raw`def area(width, height):
    """Return the area of a rectangle."""
    return width * height


help(area)
print(area(4, 5))`,
	keywordOnly: String.raw`def pay(amount, *, tip=0):
    return amount + tip


print(pay(20))
print(pay(20, tip=3))`,
	helpSorted: String.raw`help(sorted)
print(sorted([3, 1, 2], reverse=True))`
};
