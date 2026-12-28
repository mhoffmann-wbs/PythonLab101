// The Python the module shows and runs. `why-functions.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	list: String.raw`def separator():
    print("--------")


print("Shopping list")
separator()
print("milk")
print("bread")
separator()
print("2 items")`,
	predict: String.raw`def hello():
    print("Hello!")


print("Start")
hello()
hello()`
};
