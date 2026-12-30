// The Python the module shows and runs. `variables-and-names.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	weather: String.raw`city = "Lisbon"
temperature = 21
print(city, "is", temperature, "degrees")
temperature = temperature + 3
print(city, "is now", temperature, "degrees")`,
	predict: String.raw`a = 10
b = a
a = a + 5
print(a, b)`,
	typo: String.raw`price = 3
print(prise)`,
	pair: String.raw`width, height = 4, 3
print(width * height)`,
	swapWrong: String.raw`left = "tea"
right = "coffee"
left = right
right = left
print(left, right)`
};
