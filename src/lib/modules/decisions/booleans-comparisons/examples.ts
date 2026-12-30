// The Python the module shows and runs. `booleans-comparisons.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	ride: String.raw`height = 150
minimum = 140
print(height >= minimum)
print(height < minimum)
print(height == 150)
print(height != 150)
print(type(height >= minimum))`,
	more: String.raw`print("apple" == "apple")
print("apple" == "Apple")
print("apple" < "banana")
print("5" == 5)
print(0 <= 7 < 10)
print(0 <= 17 < 10)`,
	predict: String.raw`speed = 80
limit = 80
print(speed < limit)
print(speed <= limit)
print(speed == limit)`,
	mixed: String.raw`print("5" < 5)`,
	none: String.raw`answer = None
print(answer is None)
print(answer is not None)`,
	floats: String.raw`print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2) == 0.3)`
};
