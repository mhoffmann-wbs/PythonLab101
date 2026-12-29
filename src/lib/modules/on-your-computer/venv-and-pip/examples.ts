// The Python the module runs (main.py of the panels; the file is in files.ts).
// `venv-and-pip.test.ts` runs it in .venv and pins the output the text describes.

export default {
	names: String.raw`with open("requirements.txt") as file:
    for line in file:
        print(line.strip().split("==")[0])`,
	predict: String.raw`line = "rich==13.9.4"
name, version = line.split("==")
print(name, version)`
};
