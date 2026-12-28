// The Python the module shows and runs. `operators-and-expressions.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	share: String.raw`cookies = 17
people = 5
print(cookies / people)
print(cookies // people)
print(cookies % people)
print(cookies ** 2)`,
	predict: String.raw`print(2 + 3 * 4)
print((2 + 3) * 4)
print(-2 ** 2)`
};
