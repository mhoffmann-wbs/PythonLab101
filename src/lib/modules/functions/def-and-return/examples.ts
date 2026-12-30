// The Python the module shows and runs. `def-and-return.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	area: String.raw`def area(width, height):
    return width * height


room = area(4, 5)
print(room)
print(area(2, 3) + area(1, 1))`,
	predict: String.raw`def shout(word):
    print(word.upper())


result = shout("hi")
print(result)`,
	early: String.raw`def sign(number):
    if number < 0:
        return "negative"
    return "not negative"


print(sign(-4))
print(sign(7))`,
	divmod: String.raw`hours, minutes = divmod(135, 60)
print(hours, "h", minutes, "min")
print(divmod(135, 60))`
};
