<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
</script>

A café wrote down how many cups it sold on five days, and the owner wants the average, the busy days and
the total per drink. With lists and dictionaries you can do all of that, but every question needs its own
loop. **pandas** (say "pan-das") keeps the data as a **table**, like a spreadsheet, and answers each of
these questions in one line. It is the package that most data work in Python starts with.

pandas is not part of the standard library. It is a **third-party package**: other people write it, and
you install it from PyPI with `python -m pip install pandas` in a terminal. It builds on numpy, so the
last page's ideas come back here. The Python panels on this page have it already: the first time you run
code that imports it, the page downloads it, which takes a few seconds. Its own documentation is at
pandas.pydata.org.

## A table from a dictionary

The central object of pandas is the **DataFrame**: a table of rows and columns. The easiest way to make
one is from a <DocLink doc="dict" /> whose keys are the column names and whose values are lists with one
value per row:

<PythonPanel code={examples.table} />

- `import pandas as pd` imports the package under the short name `pd`, the name everyone uses.
- Each key of the dictionary became a **column** (`day`, `drink`, `cups`), with its name on top.
- The numbers `0` to `4` on the left are the **index**: a label for every row. pandas adds it for you,
  counting from 0 like a list does.
- `print` draws the table with aligned columns, so you can read it like a small spreadsheet.

## One column, and its mean

Square brackets with a column name pick a column. One column is not a table any more but a
**Series**: a single column of values together with its index:

<PythonPanel code={examples.column} />

The first five lines are the Series: the index on the left, the values on the right, and below them the
column's name and its type (`dtype: int64` means whole numbers). `.mean()` adds the values up and
divides by how many there are: `10.8` cups per day. Series have more of these summaries, such as
`.sum()`, `.max()` and `.min()`.

## Filtering rows

You know the mask from numpy: a comparison gives one `True` or `False` per value, and the mask in
square brackets keeps the `True` ones. It works the same way on a table, and it keeps whole rows:

<PythonPanel code={examples.filter} />

`sales["cups"] > 10` is a Series of truth values, one per row. `sales[...]` around it keeps the rows
where it is `True`: Monday, Wednesday and Friday. Their index labels stay `0`, `2` and `4`, because
the labels belong to the rows.

## Totals per group

`groupby` splits the rows by the values of a column and lets you summarise each part:

<PythonPanel code={examples.group} />

`sales.groupby("drink")["cups"].sum()` reads from left to right: group the rows by `drink`, take the
`cups` column of every group and add it up. The result is a Series with one entry per drink: `36`
cups of coffee and `18` of tea.

## Reading a CSV file

Data usually starts in a file. `pd.read_csv` reads a CSV file, the format you know from the
module <DocLink doc="lib:csv" />, straight into a DataFrame, and the first line becomes the column
names. This panel has a file `rentals.csv` next to the code, with five days of bike rentals:

<PythonPanel code={examples.readCsv} files={files.rentals} />

`rentals.shape` is the size of the table as a pair of rows and columns: `(5, 3)`. `.sum()` of the
`bikes` column is `52`. There was no loop and no `csv.reader`: pandas worked out the column names and
turned the numbers into numbers.

<Predict code={examples.predict} files={files.rentals} output={"3\n['Mon', 'Wed', 'Fri']\n"}>

The mask keeps the rentals with more than 10 bikes. How many rows are left, and which days are they?
`.tolist()` turns a Series into a list.

</Predict>

<TryThis>

- In the filter panel, change `sales["cups"] > 10` to `sales["drink"] == "tea"`. The mask now picks
  the tea days, Tuesday and Friday, and the table keeps those two rows.
- In the group panel, replace `.sum()` with `.mean()`. The average is `12.0` cups of coffee and
  `9.0` of tea.
- Print `sales["cups"].max()` and `sales["cups"].min()`: `15` and `7`.

</TryThis>

## Common mistakes

- **Writing `and` or `or` between two conditions.** As with numpy arrays,
  `sales[sales["cups"] > 10 and sales["cups"] < 14]` stops with `ValueError: The truth value of a Series is ambiguous.` Use `&` and
  `|` with parentheses around each comparison: `sales[(sales["cups"] > 10) & (sales["cups"] < 14)]`
  keeps Monday and Friday.
- **A column name that does not match.** The names are strings and capital letters count:
  `sales["Cups"]` stops with `KeyError: 'Cups'`.
- **Expecting the filter to change the table.** `sales[sales["cups"] > 10]` makes a new table and
  leaves `sales` as it was. To keep the result, give it a name: `busy = sales[...]`.
- **A file that is not there.** `pd.read_csv("nothing.csv")` stops with a `FileNotFoundError`. The file
  must be in the folder the program runs in.
- **Mixing up table and column.** `sales` is a `DataFrame` and `sales["cups"]` is a `Series`. A Series
  has no columns to pick from: `sales["cups"]["day"]` does not give you the days.

**Takeaway:** pandas holds data in a DataFrame: columns with names, rows with an index. `df["x"]` picks a
column (a Series), `.mean()` and `.sum()` summarise it, a mask like `df[df["x"] > n]` keeps rows,
`df.groupby("a")["b"].sum()` adds up per group, and `pd.read_csv("file.csv")` reads a file into a table.
Use `&` and `|` between conditions.
