// The Python the module shows and runs. `dict-iteration.test.ts` runs it in .venv and pins the output
// the text describes. The counting loop is in `traces.ts`.

export default {
	loops: String.raw`scores = {"Cleo": 82, "Ana": 90, "Ben": 75}
for name in scores:
    print(name)
for score in scores.values():
    print(score)
for name, score in scores.items():
    print(name, score)
for name in sorted(scores):
    print(name)`,
	build: String.raw`squares = {}
for n in range(1, 4):
    squares[n] = n * n
print(squares)`,
	predict: String.raw`stock = {"pear": 3, "fig": 0, "kiwi": 5}
total = 0
for amount in stock.values():
    total = total + amount
print(total)
for fruit, amount in stock.items():
    if amount == 0:
        print(fruit)`,
	ifelse: String.raw`votes = ["apple", "banana", "apple", "cherry", "apple"]
counts = {}
for vote in votes:
    if vote in counts:
        counts[vote] = counts[vote] + 1
    else:
        counts[vote] = 1
print(counts)`,
	fix: String.raw`prices = {"tea": 3, "milk": 2, "gum": 1}
for item in list(prices):
    if prices[item] < 3:
        del prices[item]
print(prices)`
};
