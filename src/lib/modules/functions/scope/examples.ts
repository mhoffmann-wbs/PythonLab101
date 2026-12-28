// The Python the module shows and runs. `scope.test.ts` runs it in .venv and pins the output the text
// describes.

export default {
	rate: String.raw`tax_rate = 0.2


def with_tax(price):
    return price * (1 + tax_rate)


print(with_tax(50))`,
	predict: String.raw`count = 5


def change():
    count = 99


change()
print(count)`,
	counter: String.raw`visits = 0


def visit():
    visits = visits + 1


visit()
print(visits)`
};
