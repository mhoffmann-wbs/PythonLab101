// The Python the module shows and runs. `try-except.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	several: String.raw`price = 12.0
text = input("How many people share the bill? ")
try:
    people = int(text)
    print("Each pays", price / people)
except ValueError as error:
    print("Problem:", error)
except ZeroDivisionError:
    print("Nobody to share with.")
print("Done")`,
	pair: String.raw`price = 12.0
text = input("How many people share the bill? ")
try:
    people = int(text)
    print("Each pays", price / people)
except (ValueError, ZeroDivisionError):
    print("Please type a whole number above zero.")
print("Done")`,
	notCaught: String.raw`price = 12.0
text = input("How many people share the bill? ")
try:
    people = int(text)
    print("Each pays", price / people)
except ValueError:
    print("That is not a whole number.")
print("Done")`,
	look: String.raw`text = input("How many cups? ")
if text.isdigit():
    print("Total:", 2.5 * int(text))
else:
    print("That is not a whole number.")`,
	predict: String.raw`total = 0
for text in ["4", "x", "10", "2.5"]:
    try:
        total = total + int(text)
    except ValueError:
        print("skipped", text)
print(total)`
};
