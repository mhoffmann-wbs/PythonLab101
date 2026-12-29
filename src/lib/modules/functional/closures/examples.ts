// The Python the module shows and runs. `closures.test.ts` runs it in .venv and pins the output the text
// describes.

export default {
	multiplier: String.raw`def make_multiplier(factor):
    def multiply(x):
        return x * factor

    return multiply


double = make_multiplier(2)
triple = make_multiplier(3)
print(double(5), triple(5))`,
	predict: String.raw`def make_counter():
    count = 0

    def step():
        nonlocal count
        count += 1
        return count

    return step


a = make_counter()
b = make_counter()
a()
a()
print(a(), b())`,
	nolocal: String.raw`def make_counter():
    count = 0

    def step():
        count += 1
        return count

    return step


tick = make_counter()
tick()`,
	loop: String.raw`funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])`,
	loopFix: String.raw`funcs = [lambda i=i: i for i in range(3)]
print([f() for f in funcs])`
};
