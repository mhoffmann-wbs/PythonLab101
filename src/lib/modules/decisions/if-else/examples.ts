// The Python the module shows and runs. `if-else.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	stock: String.raw`stock = 0
if stock > 0:
    print("In stock")
else:
    print("Sold out")
print("Thank you")`,
	predict: String.raw`drink = "Tea"
if drink == "tea":
    print("Hot")
else:
    print("Not tea")
print("Enjoy")`,
	noIndent: String.raw`stock = 3
if stock > 0:
print("In stock")`,
	noColon: String.raw`stock = 3
if stock > 0
    print("In stock")`,
	assign: String.raw`stock = 3
if stock = 0:
    print("Sold out")`,
	oneLine: String.raw`stock = 0
label = "In stock" if stock > 0 else "Sold out"
print(label)`
};
