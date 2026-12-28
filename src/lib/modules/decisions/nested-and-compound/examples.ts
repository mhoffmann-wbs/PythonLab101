// The Python the module shows and runs. `nested-and-compound.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	nested: String.raw`age = 20
has_id = False
if age >= 18:
    if has_id:
        print("Welcome")
    else:
        print("Show your ID")
else:
    print("Too young")`,
	combined: String.raw`age = 20
has_id = False
if age >= 18 and has_id:
    print("Welcome")
else:
    print("Not today")`,
	logic: String.raw`print(True and False)
print(True or False)
print(not True)
print(True or False and False)
print((True or False) and False)
print(not True and False)
print(not (True and False))`,
	predict: String.raw`a = True
b = False
print(a or b and b)
print((a or b) and b)
print(not a or b)`,
	truthy: String.raw`print(bool(0), bool(3), bool(""), bool("hi"))
name = ""
print(name or "guest")`,
	shortCircuit: String.raw`x = 0
print(x != 0 and 10 / x > 2)
print(10 / x > 2)`
};
