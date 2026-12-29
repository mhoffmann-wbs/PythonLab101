// The notebook cells the module shows and runs (panels with scope="notebook").
// `jupyter.test.ts` runs them in .venv as cells of one scope and pins the output the text describes.

export default {
	cell1: String.raw`scores = [3, 1, 2]`,
	cell2: String.raw`scores.append(10)
len(scores)`,
	cell3: String.raw`sum(scores)`,
	predict: String.raw`scores = [3, 1, 2]
scores.append(10)
scores.append(10)
print(len(scores))`
};
