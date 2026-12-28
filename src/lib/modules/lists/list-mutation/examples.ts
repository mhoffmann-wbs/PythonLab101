// The Python the module shows and runs. `list-mutation.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	methods: String.raw`tasks = ["wash", "cook", "read"]
tasks[1] = "bake"
tasks.append("sleep")
tasks.insert(0, "stretch")
tasks.extend(["walk", "nap"])
tasks.remove("read")
last = tasks.pop()
first = tasks.pop(0)
del tasks[1]
print(tasks)
print(last, first)`,
	predict: String.raw`a = [1, 2, 3]
b = a
c = a[:]
b.append(4)
print(a)
print(c)`
};
