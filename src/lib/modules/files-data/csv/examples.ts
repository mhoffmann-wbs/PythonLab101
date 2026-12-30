// The Python the module shows and runs. `csv.test.ts` runs it in .venv and pins the output the text
// describes. The files the snippets read are in `files.ts`.

export default {
	split: String.raw`with open("people.csv", encoding="utf-8") as f:
    for line in f:
        print(line.strip().split(","))`,
	reader: String.raw`import csv

with open("sales.csv", newline="", encoding="utf-8") as f:
    reader = csv.reader(f)
    header = next(reader)
    print(header)
    for row in reader:
        print(row)`,
	dicts: String.raw`import csv

with open("sales.csv", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
print(rows)
print(rows[0]["fruit"])`,
	write: String.raw`import csv

rows = [["name", "place"], ["Ada", "Berlin, Germany"], ["Bo", "Paris"]]
with open("people.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(rows[0])
    writer.writerows(rows[1:])

with open("people.csv", encoding="utf-8") as f:
    print(f.read(), end="")`,
	predict: String.raw`import csv

with open("people.csv", newline="", encoding="utf-8") as f:
    for row in csv.reader(f):
        print(len(row), row[1])`,
	dictWrite: String.raw`import csv

people = [
    {"name": "Ada", "place": "Berlin"},
    {"name": "Bo", "place": "Paris"},
]
with open("people.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "place"])
    writer.writeheader()
    writer.writerows(people)

with open("people.csv", encoding="utf-8") as f:
    print(f.read(), end="")`
};
