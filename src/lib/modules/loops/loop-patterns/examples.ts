// The Python the module shows and runs. `loop-patterns.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	ticket: String.raw`ticket = "48271"
total = 0
evens = 0
biggest = 0
for char in ticket:
    digit = int(char)
    total = total + digit
    if digit % 2 == 0:
        evens = evens + 1
    if digit > biggest:
        biggest = digit
print("Sum:", total, "even digits:", evens, "biggest:", biggest)`,
	table: String.raw`for row in range(1, 4):
    for col in range(1, 4):
        print(row * col, end=" ")
    print()`,
	predict: String.raw`for row in range(2):
    for col in range(3):
        print("x", end="")
    print("|")`,
	resetTotal: String.raw`total = 0
for char in "48271":
    total = 0
    total = total + int(char)
print(total)`
};
