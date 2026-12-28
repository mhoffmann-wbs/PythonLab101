// The Python the module shows and runs. `re.test.ts` runs it in .venv and pins the output the text
// describes.

export default {
	search: String.raw`import re

text = "Order 66 ships at 09:30"
match = re.search(r"\d+", text)
print(match)
print(match.group())
print(re.search(r"xyz", text))`,
	groups: String.raw`import re

text = "Order 66 ships at 09:30"
match = re.search(r"(\d+):(\d+)", text)
if match:
    print(match.group())
    print(match.group(1))
    print(match.group(2))
else:
    print("no time found")`,
	findall: String.raw`import re

print(re.findall(r"\d+", "3 apples, 12 pears and 1 melon"))
print(re.findall(r"(\d+):", "09:30 and 14:45"))
print(re.findall(r"(\d+):(\d+)", "09:30 and 14:45"))`,
	sub: String.raw`import re

print(re.sub(r"\d", "#", "call 555-1234"))
print(re.sub(r"\s+", " ", "too    many   spaces"))`,
	fullmatch: String.raw`import re

print(re.fullmatch(r"\d{5}", "12345"))
print(re.fullmatch(r"\d{5}", "123456"))
print(re.search(r"\d{5}", "123456"))
print(re.fullmatch(r"\d{2}:\d{2}", "09:30") is not None)
print(re.fullmatch(r"[a-z]+@[a-z]+\.[a-z]{2,3}", "ann@mail.org") is not None)`,
	pieces: String.raw`import re

print(re.search(r"c.t", "a cat").group())
print(re.findall(r"\w+", "hi_you 42!"))
print(re.findall(r"colou?r", "color colour"))
print(re.search(r"[aeiou]+", "queue").group())
print(re.search(r"^\d+", "12 apples").group())
print(re.search(r"\d+$", "apples 12").group())
print(re.search(r"^\d+$", "12 apples"))`,
	raw: String.raw`print(len("\n"))
print(len(r"\n"))`,
	greedy: String.raw`import re

text = '"red","green","blue"'
print(re.search(r'".*"', text).group())
print(re.search(r'"[^"]*"', text).group())
print(re.search(r'".*?"', text).group())`,
	predict: String.raw`import re

print(re.findall(r"\d+", "3 apples, 12 pears and 1 melon"))`
};
