// The Python the module shows and runs. `operators-and-expressions.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	share: String.raw`cookies = 17
people = 5
print(cookies / people)
print(cookies // people)
print(cookies % people)
print(cookies ** 2)`,
	predict: String.raw`print(2 + 3 * 4)
print((2 + 3) * 4)
print(-2 ** 2)`,
	helpers: String.raw`price = 23.456
print(round(price, 2))
print(round(price))
print(abs(3 - 10))
print(min(4, 9, 2), max(4, 9, 2))
print(divmod(17, 5))`,
	predictRound: String.raw`print(round(7.5), round(8.5))
print(abs(-2.5), max(-3, -8))`
};
