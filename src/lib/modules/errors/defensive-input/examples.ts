// The Python the module shows and runs. `defensive-input.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	order: String.raw`while True:
    text = input("How many cups (1-10)? ")
    try:
        cups = int(text)
    except ValueError:
        print("Please type a whole number.")
        continue
    if 1 <= cups <= 10:
        break
    print("Please choose a number from 1 to 10.")
print("Ordering", cups, "cups.")`,
	parse: String.raw`def parse_quantity(text):
    text = text.strip()
    if not text.isdigit():
        return None
    number = int(text)
    if 1 <= number <= 10:
        return number
    return None


for answer in ["4", "ten", "12"]:
    result = parse_quantity(answer)
    if result is None:
        print(repr(answer), "is not a valid quantity")
    else:
        print(repr(answer), "becomes", result)`,
	assertion: String.raw`def average(prices):
    assert len(prices) > 0, "average needs at least one price"
    return sum(prices) / len(prices)


print(average([2, 4]))
print(average([]))`,
	predict: String.raw`def parse_quantity(text):
    text = text.strip()
    if not text.isdigit():
        return None
    number = int(text)
    if 1 <= number <= 10:
        return number
    return None


for answer in ["5", " 7 ", "0", "-2", "3.5"]:
    print(parse_quantity(answer))`
};
