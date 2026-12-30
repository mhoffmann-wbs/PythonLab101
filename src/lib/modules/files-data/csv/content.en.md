<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
	import specs from './traces.ts';
	import traces from './traces.generated.json';
</script>

A fruit stand keeps a log of what it sold: the fruit and the kilos. Spreadsheet programs can
export a table like that as a **CSV file** (**c**omma-**s**eparated **v**alues): a plain text
file with one row of the table per line and the values of a row separated by commas. Usually the
first line is a **header**, the names of the columns:

```text
fruit,kilos
apple,3
pear,2
plum,4
```

Because it is only text, you could open it with `open()` as in the previous module and read the
lines. The standard library module `csv` (see <DocLink doc="lib:csv" />) does the splitting for
you, and does it correctly.

## Why not split by hand?

You already know `split(",")` (<DocLink doc="str.split" />). It works until a value contains a comma
itself. A CSV file protects such a value with double quotes: `"Berlin, Germany"` is **one** value.
`split` knows nothing about quotes.

<PythonPanel code={examples.split} files={files.people} />

The second line of the file is `Ada,"Berlin, Germany"`, and `split(",")` cuts it into three pieces,
`'Ada'`, `'"Berlin'` and `' Germany"'`, with the quote marks still stuck to them. The table has two
columns, but you got three values.

## csv.reader: rows as lists

`csv.reader(f)` (<DocLink doc="csv.reader" />) takes an open file and gives you the rows one by one,
each as a **list of strings**. The header is a row like any other. The built-in function <DocLink doc="next" />
takes one row out of the reader, so after `header = next(reader)` the `for` loop starts with the first data row.
Open the file with `newline=""` and `encoding="utf-8"`: the `csv` documentation asks for
`newline=""` so that the module sees the line endings itself.

<PythonPanel code={examples.reader} files={files.sales} />

The output is `['fruit', 'kilos']`, then `['apple', '3']`, `['pear', '2']` and `['plum', '4']`.
Look at the `'3'`: it is text.

## Every value is a string

A CSV file has no numbers, only text, so the reader gives you text. Add two of those and Python
joins them: `"3" + "2"` is `'32'`, not `5`. You must convert with `int()` or `float()` (see the
docs for <DocLink doc="int" />) before you calculate. The dict view below makes the conversion
easy to see.

## csv.DictReader: rows as dicts

`csv.DictReader(f)` (<DocLink doc="csv.DictReader" />) reads the header itself and gives every
row as a **dict** whose keys are the column names. You write `row["kilos"]` instead of
remembering that the kilos are in column 1. `list(csv.DictReader(f))` is a list of dicts, the shape
you know from nested data. Later libraries read whole tables in this shape, too.

<PythonPanel code={examples.dicts} files={files.sales} />

It prints `[{'fruit': 'apple', 'kilos': '3'}, {'fruit': 'pear', 'kilos': '2'}, {'fruit': 'plum', 'kilos': '4'}]`
and then `apple`. Press → or **Play** to add up the kilos.

<StepPlayer spec={specs.total} trace={traces.traces.total} />

Watch these steps:

- The seeded `sales.csv` is shown above the code. `open(...)` makes the file object `f`, drawn
  in memory by its repr.
- Each pass of the loop builds a **new** dict for the next line: first
  `fruit: 'apple', kilos: '3'`, then the pear, then the plum. Both values are strings, drawn
  with quotes.
- `int(row["kilos"])` makes a **new object**, the number `3`. The dict still holds `'3'`: converting
  does not change the row.
- `total = total + kilos` adds numbers, so `total` goes 0, 3, 5, 9. The last line prints `9`.

## Writing a CSV file

To write, open the file with `"w"`, `newline=""` and `encoding="utf-8"`, and make a
`csv.writer(f)` (<DocLink doc="csv.writer" />). `writer.writerow(row)` writes one list as one line,
`writer.writerows(rows)` writes a list of lists. The writer turns every value into text and
**adds the quotes** where a value needs them, so `"Berlin, Germany"` stays one value.

<PythonPanel code={examples.write} />

It prints the file back: `name,place`, then `Ada,"Berlin, Germany"` and `Bo,Paris`. Only the
value with the comma got quotes.

Data often is a list of dicts already, the shape `DictReader` gives you. `csv.DictWriter`
(<DocLink doc="csv.DictWriter" />) writes that shape. You tell it the columns and their order with
`fieldnames=[...]`; `writeheader()` writes them as the first line, and `writerows(rows)` writes one
line per dict, each value in the column of its key.

<PythonPanel code={examples.dictWrite} />

The file reads `name,place`, `Ada,Berlin` and `Bo,Paris`. A dict that lacks a key gets an empty
value in that column.

<Predict code={examples.predict} files={files.people} output={'2 place\n2 Berlin, Germany\n2 Paris\n'}>

The file `people.csv` has a header and two rows, and one place has a comma in it. For every row,
`print(len(row), row[1])` shows the number of values and the second one. What do the three lines
print?

</Predict>

<TryThis>

- Click **Edit code** in the step-through and change `int(row["kilos"])` to `row["kilos"]`. The
  first addition stops with `TypeError: unsupported operand type(s) for +: 'int' and 'str'`.
- Change `kilos` to `float(row["kilos"])`. The total becomes `9.0`.

</TryThis>

## Common mistakes

- **Taking the header for data.** With `csv.reader`, the first row is `['fruit', 'kilos']`. Converting
  it stops with `ValueError: invalid literal for int() with base 10: 'kilos'`. Take it out
  with `next(reader)`, or use `DictReader` (for the error see <DocLink doc="ValueError" />).
- **Calculating with strings.** `"3" + "2"` is `'32'`. And `sum(["3", "2"])` stops with
  `TypeError: unsupported operand type(s) for +: 'int' and 'str'`. Convert first.
- **Splitting by hand.** A comma inside quotes breaks `split(",")`. Let `csv` do it.
- **Forgetting `newline=""`.** The `csv` documentation asks you to open CSV files with
  `newline=""`, for reading and for writing. Make it a habit.
- **A key that is not a column.** If a dict has a key that is missing from `fieldnames`,
  `DictWriter` stops with `ValueError: dict contains fields not in fieldnames: 'age'`. Add the
  column to `fieldnames`, or leave the key out.
- **Forgetting that `DictReader` takes the header from the file.** A key that is not a column name
  stops with a `KeyError`, for example `row["Kilos"]` with a capital letter.

**Takeaway:** A CSV file is a table as text. `csv.reader` gives each row as a list of strings,
`csv.DictReader` as a dict keyed by the header, and `csv.writer` writes rows and adds quotes
where needed; `csv.DictWriter` writes a list of dicts under a header. Open CSV files with `newline=""` and `encoding="utf-8"`. Every value is a string:
convert with `int()` or `float()` before you calculate.
