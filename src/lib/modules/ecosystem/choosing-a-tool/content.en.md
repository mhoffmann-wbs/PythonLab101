<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

You can install more than half a million packages for Python, and for almost every task there are
several. A new project often starts with the question "what do I use for this?". It helps to have a
rule of thumb, and the rule is: **use the simplest tool that does the job**. Every package you add is
something to install, to learn and to keep working, so you add one when it earns its place, not before.

## Start with what Python already has

Python ships with the **standard library**, a large collection of modules that are there without
installing anything (<DocLink doc="tutorial:stdlib" /> gives a tour). It reads CSV and JSON files,
calculates statistics, works with dates, files and text. Try it first:

<PythonPanel code={examples.stdlib} />

The function <DocLink doc="statistics.mean" /> gives the average of a list, `20.5`, and `max` and `min` find the
extremes. No package, no installation, and the code runs anywhere Python runs. For four values, a list
and a few functions are the right tool.

## When a package earns its place

Now the same with numpy:

<PythonPanel code={examples.numpy} />

The result is the same, and for four values numpy gains nothing. It starts to pay off when the data is
big or the calculation is applied to every value, as in `temps * 9 / 5 + 32` without a loop. The question
is never "which tool is best", but "which tool fits this task and this size".

| Task                                                              | Tool                                                                   |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Read or write a CSV or JSON file, small calculations, dates, text | The standard library (`csv`, `json`, `statistics`, `math`, `datetime`) |
| Calculate with many numbers at once, fast                         | numpy                                                                  |
| Work with a table: columns, filtering, grouping, joining          | pandas                                                                 |
| Draw a chart or a picture                                         | matplotlib                                                             |
| Ask a website or a web service for data                           | requests                                                               |
| Let a program learn a rule from examples and predict              | scikit-learn                                                           |

Packages build on each other: pandas uses numpy inside, and scikit-learn takes numpy arrays and pandas
tables. So when you learn one, you also learn how to read the others.

<Predict code={examples.predict} output={'6\n6.0\n'}>

The same list goes through `statistics.mean` and `np.mean`. The result is the same number, but is it the
same on screen? What do the two lines print?

</Predict>

## Judging a package you do not know

Anyone can publish a package on PyPI, so look before you install. Four quick checks:

- **Documentation.** Is there a clear page that explains what it does, with examples you can understand?
- **Its PyPI page.** What does the project say about itself, when was the last release, which Python
  versions does it support? A package that has not changed for years may not work with today's Python.
- **Is it maintained and used?** Look at the project's repository: recent changes, answered questions,
  many people using it. A tool that many people rely on gets bugs fixed and has answers online.
- **Do you need it at all?** If a few lines of standard library do the job, skip the package.

Read the name carefully when you install (`python -m pip install requests`). Packages with a nearly
identical name exist, and a typo can install the wrong one.

<TryThis>

- In the first panel, replace `statistics.mean(temps)` by `sum(temps) / len(temps)`. It prints the same
  `20.5`, so even `statistics` is not needed for a plain average.
- Pick a task from your own life (a list of expenses, a chart of your steps, the weather today) and find
  its row in the table.

</TryThis>

## Common mistakes

- **Installing a package for a one-line job.** `sum(temps) / len(temps)` needs no package at all.
- **Taking the first search result.** The first answer online may use a package that is old or that you do
  not need. Check the four points above.
- **Reaching for the biggest tool.** scikit-learn for something you can calculate with a formula, or pandas
  for a list of five numbers, only adds weight.
- **Expecting the same result type everywhere.** `statistics.mean([4, 8, 6])` gives `6`, `np.mean` gives
  `6.0`. The packages follow their own conventions, so check what comes back (`print`, `type`) when you
  switch.

**Takeaway:** use the standard library first, and add a package when the task asks for it: numpy for numbers
in bulk, pandas for tables, matplotlib for pictures, requests for the web, scikit-learn for learning from
data. Before you install an unknown package, check its documentation, its PyPI page and whether it is
maintained and used.
