// The Python the module shows and runs. `string-basics.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	code: String.raw`code = "KB-4711-X"
print(len(code))
print(code[0], code[1])
print(code[-1], code[-2])
print(code[3:7])
print(code[:2], code[8:])
print(code[::-1])
print("4711" in code, "4712" in code)`,
	build: String.raw`first = "Grace"
last = "Hopper"
print(first[0] + last[0])
print(first + " " + last)
print("-" * 10)
word = "cat"
for ch in word:
    print(ch)
vowels = 0
for ch in "banana":
    if ch in "aeiou":
        vowels += 1
print(vowels)`,
	predict: String.raw`s = "stressed"
print(s[::-1])
print(s[1:4])
print(s[-3:])`
};
