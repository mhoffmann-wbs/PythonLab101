// The Python the module shows and runs. `first-script.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	hello: String.raw`# My first program
print("Hello!")
print("Python runs one line after the other.")
print(7 * 6)`,
	several: String.raw`print("Tea", "with", "milk")
print("Price:", 3 + 0.5, "euros")
print()
print("The line above is empty.")`,
	sepEnd: String.raw`print("2026", "12", "30", sep="-")
print("Loading", end="...")
print("done")
print("a", "b", "c", sep="")`,
	predict: String.raw`print("x", "y", sep="+", end="=")
print("z")`
};
