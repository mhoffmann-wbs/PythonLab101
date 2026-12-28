// The Python the module shows and runs. `exceptions-intro.test.ts` runs it in .venv and pins the
// output and the error messages the text describes.

export default {
	average: String.raw`def average(values):
    total = sum(values)
    return total / len(values)


def report(values):
    print("Scores:", values)
    print("Average:", average(values))
    print("Report done")


scores = []
report(scores)
print("The end")`,
	predict: String.raw`def half(n):
    return 10 / n


print("start")
print(half(5))
print(half(0))
print("end")`
};
