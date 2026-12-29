<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

A list of numbers is hard to read, and a picture of it is not. Five days of café sales say little as
`[12, 7, 15, 9, 11]`, but as a line you see the dip on Tuesday and the peak on Wednesday at a glance.
**matplotlib** (say "mat-plot-lib") draws such pictures: line plots, bar charts, scatter plots and many
more. It is the package behind most charts you see in Python tutorials, and pandas draws its own charts
with it.

matplotlib is not part of the standard library. It is a **third-party package**: other people write it,
and you install it from PyPI with `python -m pip install matplotlib` in a terminal. The Python panels on
this page have it already: the first time you run code that imports it, the page downloads it, which
takes a few seconds. Its own documentation is at matplotlib.org.

## A line plot

You import its drawing part, `pyplot`, under the short name `plt`. Then `plt.plot(x, y)` takes two
lists of the same length (see <DocLink doc="list" />): the positions on the horizontal axis and
the heights on the vertical axis:

<PythonPanel code={examples.line} />

Below the output, the panel shows the picture. `plt.plot` only prepares the line, and
`plt.show()` shows the picture. Where it shows up depends on where you run the code: in the panel the
picture appears below the output, in a Jupyter notebook it appears under the cell, and in a terminal or
an editor `plt.show()` opens a window and the program waits until you close it. The code is the same
everywhere.

## Title and labels

A chart without a title and labels leaves the reader guessing what the numbers mean. Each of them is one
call before `plt.show()`:

<PythonPanel code={examples.labels} />

- `plt.title("...")` writes the title above the chart.
- `plt.xlabel("...")` and `plt.ylabel("...")` name the two axes.
- `marker="o"` is an optional extra of `plt.plot` that puts a dot on every data point. You pass it by name,
  like the keyword arguments you know from functions.

## A bar chart

For values that belong to categories rather than to a sequence, a bar chart fits better. `plt.bar`
takes the names of the categories and the height of each bar:

<PythonPanel code={examples.bar} />

The picture has one bar for coffee (36 cups) and a shorter one for tea (18). The `print` after
`plt.show()` still runs and writes `54`, the total, into the output (in a terminal, once you close the window): `plt.show()` is a normal line of code,
not the end of the program.

<Predict code={examples.predict} output={'15 2\n'}>

Here `plt.plot(cups)` gets only one list. matplotlib then uses the positions 0, 1, 2, ... for the
horizontal axis. What does the `print` write: the highest value and the position of the peak?

</Predict>

<TryThis>

- In the line panel, change the last value of `cups` and run it again: the line is redrawn with the new
  end point.
- Call `plt.plot` twice before `plt.show()`, for example with `[1, 2]` and `[2, 1]`: both lines land in
  the same picture. Put a `plt.figure()` between two plots to start a second, separate picture.
- In the labels panel, replace `marker="o"` with `color="green"`.

</TryThis>

## Common mistakes

- **Two lists of different length.** `plt.plot([1, 2, 3], [4, 5])` stops with
  `ValueError: x and y must have same first dimension, but have shapes (3,) and (2,)`. There must be one
  height for every position.
- **Forgetting the import.** Without `import matplotlib.pyplot as plt`, `plt.plot(...)` stops with
  `NameError: name 'plt' is not defined`.
- **Expecting `plt.show()` to print something.** It draws and returns nothing. If you want numbers in the
  output, `print` them yourself.
- **Looking for a window in the panel.** The panel shows the picture below the output. Only in a
  terminal or an editor does `plt.show()` open its own window.
- **Leaving out title and labels.** The chart runs without them, but nobody can tell what it shows.

**Takeaway:** `import matplotlib.pyplot as plt`, then `plt.plot(x, y)` for a line or `plt.bar(names, heights)`
for bars, `plt.title(...)`, `plt.xlabel(...)` and `plt.ylabel(...)` to label them, and `plt.show()` to
see the picture. The lists need the same length. matplotlib is a third-party package, installed with pip.
