<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

You measured the temperature on four afternoons, in degrees Celsius, and a friend wants them in
Fahrenheit. With a list you have to go through the values one by one, in a loop or a list
comprehension. **numpy** (say "num-pie") lets you write the calculation once, for all values at the
same time. It is the package that almost every tool for numbers and data in Python is built on,
pandas and scikit-learn included.

numpy is not part of the standard library. It is a **third-party package**: other people write it,
and you install it from PyPI with `python -m pip install numpy` in a terminal. The Python panels on
this page have it already: the first time you run code that imports it, the page downloads it, which
takes a few seconds. Its own documentation is at numpy.org.

## An array

The central object of numpy is the **array**: a row of values that all have the same type, usually
numbers. You make one from a list with `np.array(...)`:

<PythonPanel code={examples.convert} />

- `import numpy as np` imports the package under the short name `np`. That is the `as` you know from
  imports, and `np` is the name everyone uses, in tutorials and in answers you find online.
- `np.array([18.5, 21.0, 23.5, 19.0])` makes an array from the list. `print` writes it without commas:
  `[18.5 21.  23.5 19. ]`. `21.` is numpy's short way to write `21.0`, and the spaces line the
  numbers up.
- `temps * 9 / 5 + 32` does the calculation with **every** value, and the result is a new array:
  `[65.3 69.8 74.3 66.2]`. No loop, no `for`. numpy calls this a **vectorised** operation: one
  operation for the whole array.

Compare it with the list version, which needs a comprehension and prints a list with commas:

<PythonPanel code={examples.listWay} />

For four values both are fine. For a million values, the numpy version is many times faster, because
numpy runs the loop in fast compiled code instead of in Python, one value at a time.

## Summaries and conditions

An array has methods that summarise it, and a comparison gives you an array of `True` and `False`:

<PythonPanel code={examples.summary} />

- `temps.mean()` is the average, `20.5`; `temps.max()` and `temps.min()` are `23.5` and `18.5`.
- `temps > 20` compares every value with 20 and gives `[False  True  True False]`, one truth value per
  temperature. Such an array of truth values is called a **mask**.
- `temps[temps > 20]` puts the mask in square brackets and keeps the values where the mask is `True`:
  `[21.  23.5]`, the two warm afternoons. You will see this exact pattern again in pandas, for picking
  rows of a table.

<Predict code={examples.predict} output={'[1, 2, 3, 1, 2, 3]\n[2 4 6]\n'}>

The same `* 2`, once on a list and once on an array. What do the two lines print?

</Predict>

With two arrays of the same length, an operator works **pair by pair**: the first value with the first,
the second with the second. Prices times amounts gives what each item costs, and `.sum()` adds it up:

<PythonPanel code={examples.bill} />

The first line is `[5. 4. 6.]`: 2.5 · 2, 4.0 · 1 and 1.2 · 5. The second is the total, `15.0`.

<TryThis>

- In the summary panel, change `temps[temps > 20]` to `temps[temps < 20]`. Now it prints `[18.5 19. ]`, the
  two cooler afternoons.
- Run `print([1, 2, 3] + [4, 5, 6])` and then `print(np.array([1, 2, 3]) + np.array([4, 5, 6]))` (with the
  import). The list version glues the lists together into `[1, 2, 3, 4, 5, 6]`; the array version adds the
  pairs and prints `[5 7 9]`.

</TryThis>

## Common mistakes

- **Expecting a list to behave like an array.** `[1, 2, 3] * 2` repeats the list and `+` joins two lists.
  Only arrays calculate with every value. For a list, use a comprehension (or <DocLink doc="sum" /> for a
  total).
- **Writing `and` or `or` between two conditions on arrays.** `temps[temps > 19 and temps < 23]` stops
  with `ValueError: The truth value of an array with more than one element is ambiguous.`, because `and`
  wants one truth value, not a whole array. numpy uses `&` (and) and `|` (or), with parentheses around
  each comparison: `temps[(temps > 19) & (temps < 23)]` gives `[21.]`.
- **Mixing types in one array.** All values of an array have one type. `np.array([1, "two", 3])` turns
  every value into a string: `['1' 'two' '3']`, and calculating with it fails.
- **Forgetting the import.** Without `import numpy as np` at the top, `np.array(...)` stops with
  `NameError: name 'np' is not defined`.

**Takeaway:** numpy's array is a row of values of one type. Arithmetic and comparisons work on every value
at once (`temps * 9 / 5 + 32`, `temps > 20`), two arrays combine pair by pair, `.mean()`, `.max()` and
`.sum()` summarise, and a mask in square brackets keeps the values you want. Write `import numpy as np`,
and use `&` and `|` between conditions.
