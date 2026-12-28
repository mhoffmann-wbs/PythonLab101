// The Python the module shows and runs. `list-basics.test.ts` runs it in .venv and pins
// the output the text describes.

export default {
	shopping: String.raw`shopping = ["milk", "eggs", "bread", "tea"]

print(len(shopping))
print(shopping[0], shopping[-1])
print(shopping[1:3])
print(shopping[::2])
print("tea" in shopping)
print("rice" not in shopping)
print(shopping + ["jam"])
print(["ho"] * 3)
for item in shopping:
    print("Buy", item)`,
	predict: String.raw`letters = ["a", "b", "c", "d", "e"]
print(letters[1:4])
print(letters[-2])`,
	outOfRange: String.raw`shopping = ["milk", "eggs", "bread", "tea"]
print(shopping[4])`
};
