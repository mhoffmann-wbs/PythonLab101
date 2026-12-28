// The Python the module shows and runs. `exception-hierarchy.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	wrongOrder: String.raw`try:
    print(10 / 0)
except Exception:
    print("something went wrong")
except ZeroDivisionError:
    print("division by zero")`,
	rightOrder: String.raw`try:
    print(10 / 0)
except ZeroDivisionError:
    print("division by zero")
except Exception:
    print("something went wrong")`,
	lastResort: String.raw`for value in [4, 0, "x"]:
    try:
        print(8 / value)
    except ZeroDivisionError:
        print("zero")
    except Exception as error:
        print("other:", type(error).__name__)`,
	typo: String.raw`total = 0
for price in [2.5, 3.0]:
    try:
        total = total + prise
    except Exception:
        print("skipped", price)
print("total:", total)`,
	kind: String.raw`try:
    print([1, 2][5])
except Exception as error:
    print(isinstance(error, IndexError))
    print(isinstance(error, LookupError))
    print(isinstance(error, KeyError))`,
	predict: String.raw`data = {"a": 1}
try:
    print(data["b"])
except IndexError:
    print("index")
except LookupError:
    print("lookup")
except KeyError:
    print("key")`
};
