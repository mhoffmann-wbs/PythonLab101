// The Python the module shows and runs. `numpy.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	convert: String.raw`import numpy as np

temps = np.array([18.5, 21.0, 23.5, 19.0])
print(temps)
print(temps * 9 / 5 + 32)`,
	listWay: String.raw`temps = [18.5, 21.0, 23.5, 19.0]
print([t * 9 / 5 + 32 for t in temps])`,
	summary: String.raw`import numpy as np

temps = np.array([18.5, 21.0, 23.5, 19.0])
print(temps.mean(), temps.max(), temps.min())
print(temps > 20)
print(temps[temps > 20])`,
	predict: String.raw`import numpy as np

print([1, 2, 3] * 2)
print(np.array([1, 2, 3]) * 2)`,
	bill: String.raw`import numpy as np

prices = np.array([2.5, 4.0, 1.2])
amounts = np.array([2, 1, 5])
print(prices * amounts)
print((prices * amounts).sum())`
};
