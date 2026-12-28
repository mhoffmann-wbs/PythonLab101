// The Python the module shows and runs. `elif-chains.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	grade: String.raw`score = 74
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"
print("Grade:", grade)`,
	wrongOrder: String.raw`score = 94
if score >= 70:
    grade = "C"
elif score >= 80:
    grade = "B"
elif score >= 90:
    grade = "A"
else:
    grade = "F"
print("Grade:", grade)`,
	predict: String.raw`n = 15
if n > 10:
    print("big")
if n > 5:
    print("medium")
if n > 20:
    print("huge")`
};
