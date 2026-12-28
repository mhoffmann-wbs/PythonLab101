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
print(add("y"))`
};
