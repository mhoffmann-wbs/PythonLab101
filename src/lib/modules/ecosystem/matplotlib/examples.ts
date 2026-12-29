// The Python the module shows and runs. `matplotlib.test.ts` runs it in .venv and pins the output
// and the number of pictures the text describes.

export default {
	line: String.raw`import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5]
cups = [12, 7, 15, 9, 11]

plt.plot(days, cups)
plt.show()`,
	labels: String.raw`import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5]
cups = [12, 7, 15, 9, 11]

plt.plot(days, cups, marker="o")
plt.title("Cups sold per day")
plt.xlabel("Day")
plt.ylabel("Cups")
plt.show()`,
	bar: String.raw`import matplotlib.pyplot as plt

drinks = ["coffee", "tea"]
totals = [36, 18]

plt.bar(drinks, totals)
plt.title("Cups per drink")
plt.ylabel("Cups")
plt.show()
print(sum(totals))`,
	predict: String.raw`import matplotlib.pyplot as plt

cups = [12, 7, 15, 9, 11]
plt.plot(cups)
plt.show()
print(max(cups), cups.index(max(cups)))`
};
