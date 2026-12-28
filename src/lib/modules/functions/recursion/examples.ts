// The Python the module shows and runs. `recursion.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	countdown: String.raw`def countdown(n):
    if n == 0:
        print("Liftoff!")
    else:
        print(n)
        countdown(n - 1)


countdown(3)`,
	predict: String.raw`def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)


print(total(3))`,
	forever: String.raw`def forever(n):
    return forever(n + 1)


forever(1)`
};
