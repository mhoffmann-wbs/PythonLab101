// The Python the module shows and runs. `else-finally-custom.test.ts` runs it in .venv and pins the
// output the text describes.
export default {
	divide: String.raw`def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("cannot divide by zero")
        return None
    else:
        print("division worked")
        return result
    finally:
        print("finally runs")


print(divide(6, 3))
print(divide(1, 0))`,
	uncaught: String.raw`try:
    print(10 / 0)
except ValueError:
    print("not a number")
finally:
    print("cleaning up")
print("after the try statement")`,
	shop: String.raw`class ShopError(Exception):
    """Base class for the errors of this shop."""


class OutOfStockError(ShopError):
    """The item is sold out."""


stock = {"tea": 3, "cake": 0}


def sell(item):
    if item not in stock:
        raise ShopError(f"we do not sell {item}")
    if stock[item] == 0:
        raise OutOfStockError(f"{item} is sold out")
    stock[item] -= 1
    return item


for name in ["tea", "cake", "soup"]:
    try:
        print("sold", sell(name))
    except OutOfStockError as error:
        print("sorry,", error)
    except ShopError as error:
        print("problem:", error)`,
	predict: String.raw`class ShopError(Exception):
    pass


class OutOfStockError(ShopError):
    pass


for item in ["tea", "cake"]:
    try:
        if item == "cake":
            raise OutOfStockError(item)
        print("ok", item)
    except ShopError as error:
        print(type(error).__name__, error)
    finally:
        print("next")`,
	priceOf: String.raw`class ShopError(Exception):
    """Base class for the errors of this shop."""


prices = {"tea": 2.5}


def price_of(item):
    try:
        return prices[item]
    except KeyError as error:
        raise ShopError(f"no price for {item}") from error


print(price_of("tea"))
print(price_of("cake"))`,
	finallyReturn: String.raw`def save():
    try:
        raise ValueError("disk full")
    finally:
        return "saved"


print(save())`
};
