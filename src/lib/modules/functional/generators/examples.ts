// The Python the module shows and runs. `generators.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	countdown: String.raw`def countdown(n):
    while n > 0:
        yield n
        n -= 1


g = countdown(3)
print(next(g))
print(next(g))
for rest in g:
    print(rest)`,
	finished: String.raw`def countdown(n):
    while n > 0:
        yield n
        n -= 1


g = countdown(2)
print(next(g))
print(next(g))
print(next(g, "done"))
print(list(g))
print(next(g))`,
	endless: String.raw`from itertools import islice


def ids():
    number = 1
    while True:
        yield f"id-{number}"
        number += 1


for name in ids():
    print(name)
    if name == "id-3":
        break
print(list(islice(ids(), 2)))`,
	expression: String.raw`nums = [1, 2, 3, 4]
squares = (n * n for n in nums)
print(next(squares))
print(sum(squares))
print(sum(n * n for n in nums))
print(sum(squares))`,
	predict: String.raw`def letters():
    print("start")
    yield "a"
    print("middle")
    yield "b"


g = letters()
print("made")
print(next(g))`
};
