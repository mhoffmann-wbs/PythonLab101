// The Python the module shows and runs. `string-methods.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	case: String.raw`name = "ada LOVELACE"
print(name.upper(), name.lower())
print(name.title(), name.capitalize())
print(name)`,
	trim: String.raw`raw = "  hello \n"
print(repr(raw.strip()), repr(raw.lstrip()), repr(raw.rstrip()))
print("--hi--".strip("-"))
print("a-b-c".replace("-", ""))`,
	email: String.raw`email = input("Email: ")
email = email.strip().lower()
print(repr(email))
print(email.endswith("@example.com"))
print(email.replace("example", "demo"))`,
	search: String.raw`text = "banana bread"
print(text.find("an"), text.find("x"))
print(text.count("an"), text.count("a"))
print(text.startswith("ban"), text.endswith("bread"))
print(text.index("bread"))`,
	predict: String.raw`word = "Mississippi"
print(word.upper().count("S"))
print(word.replace("ss", "SS"))
print(word.find("pp"), word.find("PP"))`
};
