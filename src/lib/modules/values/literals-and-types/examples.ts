// The Python the module shows and runs. `literals-and-types.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	kinds: String.raw`print(type(42))
print(type(3.5))
print(type("42"))
print(type(True))
print(type(None))
print("Tea\nCoffee")
print('She said "hi"')
print("She said \"hi\"")
print("""Dear Sam,
see you soon!""")`,
	predict: String.raw`print(type("True"))
print(type(True))`,
	quotes: String.raw`print('It's')`
};
