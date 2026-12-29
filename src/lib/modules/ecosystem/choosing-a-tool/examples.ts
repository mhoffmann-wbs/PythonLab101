// The Python the module shows and runs. `choosing-a-tool.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	stdlib: String.raw`import statistics

temps = [18.5, 21.0, 23.5, 19.0]
print(statistics.mean(temps))
print(max(temps), min(temps))`,
	numpy: String.raw`import numpy as np

temps = np.array([18.5, 21.0, 23.5, 19.0])
print(temps.mean())
print(temps.max(), temps.min())`,
	predict: String.raw`import statistics

import numpy as np

scores = [4, 8, 6]
print(statistics.mean(scores))
print(np.mean(scores))`
};
