// The Python the module shows and runs. `raise-and-propagate.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	raise: String.raw`def check_age(age):
    if age < 0:
        raise ValueError("age cannot be negative")
    return age


def read_age(text):
    age = int(text)
    return check_age(age)


try:
    print(read_age("-4"))
except ValueError as error:
    print("Problem:", error)
print("Done")`,
	uncaught: String.raw`def check_age(age):
    if age < 0:
        raise ValueError("age cannot be negative")
    return age


def read_age(text):
    age = int(text)
    return check_age(age)


print(read_age("-4"))
print("Done")`,
	reraise: String.raw`def check_age(age):
    if age < 0:
        raise ValueError("age cannot be negative")
    return age


def read_age(text):
    try:
        return check_age(int(text))
    except ValueError:
        print("read_age: could not use", text)
        raise


try:
    print(read_age("-4"))
except ValueError as error:
    print("Problem:", error)
print("Done")`,
	kinds: String.raw`def double(number):
    if not isinstance(number, (int, float)):
        raise TypeError("number must be an int or a float")
    if number < 0:
        raise ValueError("number cannot be negative")
    return number * 2


for value in [4, -1, "7"]:
    try:
        print(double(value))
    except ValueError as error:
        print("bad value:", error)
    except TypeError as error:
        print("bad type:", error)`,
	predict: String.raw`def pick(items, index):
    if index >= len(items):
        raise IndexError("no such item")
    return items[index]


for index in [0, 5]:
    try:
        print(pick(["tea", "coffee"], index))
    except IndexError as error:
        print("Problem:", error)
print("Done")`
};
