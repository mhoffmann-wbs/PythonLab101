// The Python the module shows and runs (main.py of the panels; the package is in files.ts).
// `packages-and-pip.test.ts` runs it in .venv and pins the output the text describes.

export default {
	dotted: String.raw`import shop.prices

print("start")
print(shop.prices.net_price(11.9))`,
	fromImport: String.raw`from shop.prices import net_price
from shop import stock

print(net_price(23.8))
print(stock.in_stock("mug"))`,
	predict: String.raw`from shop import stock
from shop.prices import net_price

print("ready")
print(stock.in_stock("tea"), net_price(5.95))`,
	notLoaded: String.raw`import shop

print(shop.prices.net_price(11.9))`
};
