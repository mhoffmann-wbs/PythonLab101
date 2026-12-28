// The Python the module shows and runs. `algorithm-recipe.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	bill: String.raw`# Split a dinner bill, with a 10 percent tip, between friends.
food = 48
drinks = 22
people = 4

# 1. Add food and drinks.
subtotal = food + drinks
# 2. The tip is a tenth of the subtotal.
tip = subtotal / 10
# 3. The total is the subtotal plus the tip.
total = subtotal + tip
# 4. Divide the total between the people.
share = total / people

print("Tip:", tip)
print("Total:", total)
print("Each person pays", share)`,
	predict: String.raw`minutes = 90
hours = minutes / 60
print(hours, "hours")`
};
