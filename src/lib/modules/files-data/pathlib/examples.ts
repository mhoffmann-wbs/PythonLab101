// The Python the module shows and runs. `pathlib.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	parts: String.raw`from pathlib import Path

path = Path("logs") / "monday.txt"
print(path)
print(repr(path))
print(path.name)
print(path.stem, path.suffix)
print(path.parent)`,
	readwrite: String.raw`from pathlib import Path

folder = Path("logs")
print(folder.exists(), folder.is_dir())
monday = folder / "monday.txt"
print(monday.read_text(encoding="utf-8").strip())
friday = folder / "friday.txt"
print(friday.exists())
count = friday.write_text("5100\n", encoding="utf-8")
print(count)
print(friday.is_file())`,
	listing: String.raw`from pathlib import Path

folder = Path("logs")
for path in sorted(folder.iterdir()):
    print(path)
print(sorted(folder.glob("*.txt")))
with open(folder / "monday.txt", encoding="utf-8") as file:
    print(file.readline().strip())`,
	mkdir: String.raw`from pathlib import Path

reports = Path("reports")
reports.mkdir(exist_ok=True)
reports.mkdir(exist_ok=True)
(reports / "week.txt").write_text("done\n", encoding="utf-8")
for path in sorted(reports.iterdir()):
    print(path)`,
	predict: String.raw`from pathlib import Path

folder = Path("logs")
names = []
for path in sorted(folder.glob("*.md")):
    names.append(path.stem)
print(names)
print(len(sorted(folder.glob("*"))))`
};
