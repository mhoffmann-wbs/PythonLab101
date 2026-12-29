// The Python the module shows and runs (main.py; the helper files are in files.ts).
// `own-modules.test.ts` runs it in .venv and pins the output the text describes.

export default {
	twice: String.raw`import prices
import prices

print("VAT:", prices.VAT)
print("Gross:", prices.with_vat(50))`,
	names: String.raw`import prices

print(__name__)
print(prices.__name__)`,
	fromImport: String.raw`from prices import net_price

print(net_price(60))`,
	shadow: String.raw`import statistics

print(statistics.mean([2, 4, 9]))`,
	predict: String.raw`from prices import VAT, with_vat
import prices

print(with_vat(10))
print(VAT is prices.VAT)`
};
