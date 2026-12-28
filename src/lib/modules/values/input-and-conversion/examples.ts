// The Python the module shows and runs. `input-and-conversion.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	greet: String.raw`name = input("What is your name? ")
print("Nice to meet you,", name)`,
	predict: String.raw`print("3" + "4")
print(int("3") + int("4"))`,
	convert: String.raw`print(int("42"), int(" 42 "))
print(float("3.5"), float("7"))
print(str(42) + "!")`,
	year: String.raw`year = int(input("Which year were you born? "))
print("In 2030 you will turn", 2030 - year)`,
	forgot: String.raw`age = input("Your age? ")
print(age + 1)`
};
