// The Python the module shows and runs. `while-loop.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	savings: String.raw`savings = 10
months = 0
while savings < 100:
    savings = savings * 2
    months = months + 1
    print("Month", months, "->", savings)
print("Reached", savings, "after", months, "months")`,
	predict: String.raw`n = 3
while n > 0:
    print(n)
    n = n - 1
print("Go!")`,
	endless: String.raw`count = 1
while count < 3:
    double = count * 2
print("Done")`
};
