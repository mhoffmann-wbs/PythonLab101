// The Python the module shows and runs. `text-files.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	read: String.raw`with open("shopping.txt", encoding="utf-8") as f:
    text = f.read()
print(repr(text))
print(len(text))
print(f.closed)`,
	write: String.raw`with open("log.txt", "w", encoding="utf-8") as f:
    count = f.write("first")
    f.write("\n")
print(count)

with open("log.txt", "a", encoding="utf-8") as f:
    print("second", file=f)

with open("log.txt", encoding="utf-8") as f:
    print(repr(f.read()))`,
	missing: String.raw`try:
    with open("missing.txt", encoding="utf-8") as f:
        text = f.read()
except FileNotFoundError as error:
    print("Could not read:", error)`,
	predict: String.raw`with open("shopping.txt", encoding="utf-8") as f:
    first = f.read()
    second = f.read()
print(len(first), len(second))
print(repr(second))`
};
