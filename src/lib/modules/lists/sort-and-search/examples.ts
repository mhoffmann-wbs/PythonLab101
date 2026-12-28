// The Python the module shows and runs. `sort-and-search.test.ts` runs it in .venv and pins
// the output the text describes.

export default {
	order: String.raw`times = [12.8, 11.9, 13.4, 12.1]
print(sorted(times))
print(times)
times.sort()
print(times)
times.sort(reverse=True)
print(times)`,
	predict: String.raw`times = [12.8, 11.9, 13.4]
times = times.sort()
print(times)`,
	extremes: String.raw`times = [12.8, 11.9, 13.4, 12.1]
print(min(times))
print(max(times))
print(len(times))
print(sum(times) / len(times))`,
	words: String.raw`words = ["fig", "pear", "apple", "kiwi"]
print(sorted(words))
print(sorted(words, key=len))
print(list(reversed(words)))`,
	search: String.raw`laps = [12.8, 11.9, 13.4, 12.1, 12.8]
print(12.1 in laps)
print(9.9 in laps)
print(laps.index(12.8))
print(laps.count(12.8))`,
	find: String.raw`times = [12.8, 11.9, 13.4, 12.1]
target = 13.4
position = -1
for i in range(len(times)):
    if times[i] == target:
        position = i
        break
print(position)`,
	missing: String.raw`times = [12.8, 11.9, 13.4]
print(times.index(9.9))`,
	noneIndex: String.raw`times = [12.8, 11.9, 13.4]
times = times.sort()
print(times[0])`,
	mixed: String.raw`print(sorted([3, "two", 1]))`
};
