// The Python the module shows and runs. `interpreter-and-repl.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	bare: String.raw`3 + 4
print(3 + 4)`,
	predict: String.raw`print("a")
2 * 5
print("b")`,
	repl: String.raw`3 + 4
print("hi")
20 * 3
"tea"`
};
