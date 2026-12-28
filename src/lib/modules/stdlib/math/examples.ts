// The Python the module shows and runs. `math.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	constants: String.raw`import math

radius = 2
print(math.pi)
print(round(math.pi * radius**2, 2))
print(math.pow(2, 3), 2**3)
print(math.sqrt(16), 16**0.5)`,
	rounding: String.raw`import math

print(math.floor(2.7), math.ceil(2.7), int(2.7), round(2.7))
print(math.floor(-2.7), math.ceil(-2.7), int(-2.7), round(-2.7))
print(round(2.5), round(3.5), round(2.567, 2))`,
	floats: String.raw`import math

print(0.1 + 0.2 == 0.3)
print(0.1 + 0.2)
print(math.isclose(0.1 + 0.2, 0.3))`,
	predict: String.raw`import math

print(math.floor(-1.5), math.ceil(-1.5), round(-1.5), int(-1.5))`
};
