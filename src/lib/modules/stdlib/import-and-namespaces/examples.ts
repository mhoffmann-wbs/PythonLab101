// The Python the module shows and runs. `import-and-namespaces.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	circle: String.raw`import math

radius = 3
area = math.pi * radius**2
print(round(area, 2))
print(math.sqrt(49))
print(type(math).__name__)`,
	names: String.raw`import math
from math import sqrt
import math as m

print(math.floor(2.7))
print(sqrt(16))
print(m.floor(2.7))
print("sqrt" in dir(math), "squareroot" in dir(math))`,
	clash: String.raw`from math import *

print(pow(2, 3))
pi = 3
print(pi)`,
	predict: String.raw`import math as m
from math import ceil

total = ceil(4.2)
print(total, m.ceil(4.2) == total)
print(m.floor(4.9))
print(ceil(-1.5))`
} satisfies Record<string, string>;
