// The Python the module shows and runs. `for-and-range.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	laps: String.raw`for number in range(1, 4):
    print("Lap", number)
print("Finished, last lap was", number)`,
	predict: String.raw`for i in range(2, 8, 2):
    print(i)`
};
