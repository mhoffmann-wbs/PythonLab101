// The Python the module shows and runs. `break-continue-pass.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	search: String.raw`sentence = "tea time"
position = 0
for char in sentence:
    if char == " ":
        break
    position = position + 1
print("First space at position", position)`,
	predict: String.raw`for n in range(1, 6):
    if n == 3:
        continue
    print(n)`,
	nested: String.raw`for row in range(3):
    for col in range(3):
        if col == 1:
            break
        print(row, col)`,
	whileContinue: String.raw`n = 0
while n < 5:
    if n == 2:
        continue
    n = n + 1`,
	untilDone: String.raw`total = 0
while True:
    line = input("Price or done: ")
    if line == "done":
        break
    total = total + int(line)
print("Total:", total)`,
	readFirst: String.raw`total = 0
line = input("Price or done: ")
while line != "done":
    total = total + int(line)
    line = input("Price or done: ")
print("Total:", total)`
};
