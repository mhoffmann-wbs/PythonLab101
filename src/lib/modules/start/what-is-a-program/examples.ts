// The Python the module shows and runs. `what-is-a-program.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	time: String.raw`# Input: the numbers we start from
# Processing: the multiplications
# Output: what print shows
print("Minutes in a week:", 7 * 24 * 60)
print("Seconds in a day:", 24 * 60 * 60)`,
	predict: String.raw`print("5 + 5 =", 5 + 5)
print("5 + 5")`
};
