// The Python the module shows and runs. `loop-else.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	prime: String.raw`number = 21
for divisor in range(2, number):
    if number % divisor == 0:
        print(number, "is divisible by", divisor)
        break
else:
    print(number, "is prime")`,
	predict: String.raw`for n in range(3):
    print(n)
else:
    print("done")`,
	whileElse: String.raw`n = 0
while n < 3:
    n = n + 1
else:
    print("finished with", n)`
};
