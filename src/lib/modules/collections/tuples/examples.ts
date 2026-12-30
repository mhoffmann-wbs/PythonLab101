// The Python the module shows and runs. `tuples.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	date: String.raw`date = (2026, 12, 28)
print(date[0], date[-1])
print(date[1:])
print(len(date), 12 in date)
year, month, day = date
print(f"{day}.{month}.{year}")`,
	predict: String.raw`a, b, c = 1, 2, 3
a, b, c = c, a, b
print(a, b, c)`,
	starred: String.raw`row = ("Ann", 9, 7, 8)
name, *scores = row
print(name, scores)
*others, last = row
print(last)
first, *rest = (5,)
print(first, rest)`
};
