// The Python the module shows and runs. `dict-basics.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	lookup: String.raw`prices = {"tea": 2.5, "cake": 3.0}
print(prices["tea"])
print(prices.get("coffee"))
print(prices.get("coffee", 0))
print("cake" in prices, 3.0 in prices)
print(len(prices))`,
	remove: String.raw`stock = {"tea": 5, "cake": 2}
sold = stock.pop("cake")
print(sold, stock)
colors = {"red": 1, "blue": 2, "red": 3}
print(colors)
print(len(colors))`,
	predict: String.raw`menu = {"soup": 4, "salad": 5}
menu["soup"] = 6
menu["salad"] = menu["salad"] + 1
menu["pasta"] = 8
print(menu)
print(len(menu))`,
	zipped: String.raw`dishes = ["soup", "salad", "pasta"]
prices = [6, 6, 8]
for dish, price in zip(dishes, prices):
    print(dish, price)
menu = dict(zip(dishes, prices))
print(menu)`
};
