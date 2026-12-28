// The Python the module shows and runs. `debugging-by-hand.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	shipping: String.raw`total = 30 + 20
if total > 50:
    shipping = 0
else:
    shipping = 5
print("Shipping:", shipping)`,
	debug: String.raw`total = 30 + 20
print("debug: total is", total, "and the test is", total > 50)
if total > 50:
    shipping = 0
else:
    shipping = 5
print("Shipping:", shipping)`,
	fixed: String.raw`total = 30 + 20
if total >= 50:
    shipping = 0
else:
    shipping = 5
print("Shipping:", shipping)`,
	predict: String.raw`a = 4
b = a + 1
a = b * 2
print(a, b)`
};
