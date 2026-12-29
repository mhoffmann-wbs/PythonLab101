// The Python the module shows and runs. `objects-and-methods.test.ts` runs it in .venv and pins
// the output the text describes.

export default {
	inspect: String.raw`text = "hello"
print(type(text))
print(isinstance(text, str))
print("upper" in dir(text))
print("append" in dir(text))`,
	attributes: String.raw`from datetime import date

number = 3 + 4j
print(number.real, number.imag)

day = date(2026, 12, 28)
print(day.year, day.month, day.day)
print(day.weekday())`,
	predict: String.raw`words = ["pear", "fig", "apple"]
ordered = words.sort()
print(ordered)
print(words)

name = "Ada"
name.upper()
print(name)`
};
