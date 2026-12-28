// The Python the module shows and runs. `text-checks.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	validate: String.raw`answer = input("How many cups? ")
if answer.isdigit():
    cups = int(answer)
    print("Total:", cups * 2.5)
else:
    print("Digits only, please, not", repr(answer))`,
	checks: String.raw`print("abc".isalpha(), "abc1".isalpha())
print("abc1".isalnum(), "a b".isalnum())
print("   ".isspace(), "ABC".isupper(), "abc".islower())
print("42".isdigit(), "-5".isdigit(), "3.5".isdigit(), "".isdigit())`,
	compare: String.raw`print("Tea" == "tea")
print("Tea".lower() == "tea".lower())
print("Zebra" < "apple")
print("10" < "9")
print(10 < 9)`,
	codes: String.raw`print(ord("A"), ord("a"), ord("0"))
print(chr(97), chr(66))
print(ord("é"), ord("€"))
print(chr(ord("a") + 1))`,
	shift: String.raw`word = "zebra cat"
secret = ""
for letter in word:
    if letter.isalpha():
        secret += chr((ord(letter) - 97 + 3) % 26 + 97)
    else:
        secret += letter
print(secret)`,
	predict: String.raw`print("cat" < "cow")
print("Cat" > "cow")
print("9" < "10")
print("9" < "A")`
};
