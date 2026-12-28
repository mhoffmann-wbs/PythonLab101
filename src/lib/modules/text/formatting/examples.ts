// The Python the module shows and runs. `formatting.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	plus: String.raw`print("Total: " + 5)`,
	plusFixed: String.raw`print("Total: " + str(5))`,
	sepEnd: String.raw`print("a", "b", "c", sep="-")
print("loading", end="...")
print("done")
print("x", "y", sep="")`,
	fstring: String.raw`name = "Ada"
age = 36
print(f"{name} is {age}")
print(f"next year: {age + 1}")
print(f"{{age}} is {age}")
print(f"{age=}")`,
	specs: String.raw`print(f"{3.14159:.2f}")
print(f"[{'Ada':>8}][{'Ada':<8}][{'Ada':^8}]")
print(f"[{42:>8}][{42:<8}][{42:^8}]")
print(f"{1234567:,}")
print(f"{7:05d}")
print(f"{0.256:.1%}")`,
	receipt: String.raw`price = 399.5
total = 0
print(f"{'Qty':>3} {'Price':>7} {'Total':>9}")
for qty in range(1, 6):
    line = qty * price
    total += line
    print(f"{qty:>3} {price:>7.2f} {line:>9,.2f}")
print(f"{'Sum':>11} {total:>9,.2f}")`,
	predict: String.raw`print(f"{12:>5}!{3.14159:.1f}!{1000000:,}")
print(f"{9:03d}")
print(f"{0.5:.0%}")`
};
