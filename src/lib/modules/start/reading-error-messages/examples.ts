// The Python the module shows and runs. `reading-error-messages.test.ts` runs it in .venv and pins the
// output and the error messages the text describes.

export default {
	runtime: String.raw`item = "tea"
price = 3
print("Item:", item)
print("Cost:", price * quantity)
print("Done")`,
	syntax: String.raw`print("Start")
print("Total:", 3 +)
print("End")`,
	predict: String.raw`print("one")
print(10 / 0)
print("two")`
};
