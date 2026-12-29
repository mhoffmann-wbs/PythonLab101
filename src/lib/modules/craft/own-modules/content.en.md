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

A program that does everything in one file grows long, and the price rules you wrote for one program
are wanted by the next one too. The answer is to put code that belongs together into its own file and
**import** it where you need it, just like `import math`. You have been importing files other people
wrote. Now you write the file yourself.

## Every .py file is a module

A **module** is a Python file. That is the whole definition: a file called `prices.py` is a module called
`prices`, with the name of the file minus `.py`. It is described in <DocLink doc="tutorial:modules" />. Here
is such a file. It sits next to `main.py`, the file you run, so `import prices` finds it:

<PythonPanel code={examples.twice} files={files.prices} />

Above the panel you see `prices.py`, which has a constant `VAT` (the tax rate, 20 %) and two functions. The
panel itself is `main.py`. Run it:

- `import prices` runs the whole file `prices.py` from top to bottom, so `prices.py is loading` is
  printed first. Running it means that `VAT = 0.2` is assigned and the two `def` statements create their
  functions.
- The second `import prices` does **not** run the file again. Python remembers the module it already
  imported, so `prices.py is loading` is printed **once**, although the module is imported twice.
- `prices.VAT` and `prices.with_vat(50)` look names up **inside** the module, with a dot. The program prints
  `VAT: 0.2` and `Gross: 60.0`.

The statement itself is described in <DocLink doc="reference:import" />.

## The module is an object

Press → or **Play**. The step-through shows only the lines of `main.py`; the lines of `prices.py` run
inside the first step.

<StepPlayer spec={specs.use} trace={traces.traces.use} files={files.prices} />

Watch these steps:

- Line 1, `import prices`, makes `prices` point to a new **module** object in memory. Its names are the
  names `prices.py` created: `VAT`, `with_vat` and `net_price`. In the output you see that the file's
  `print` ran during this step.
- `prices.VAT` in line 3 means "the name `VAT` inside the module `prices`", so it finds `0.2`.
- `prices.with_vat(50)` in line 4 calls the function from the module, and `gross` points to `60.0`.

A module is like a namespace (a place where names live) that you reach with a dot, the same as
`math.pi`. The names in your own file stay separate from the names in the module: if `main.py` also had
a `VAT`, it would be a different one from `prices.VAT`.

## Import only some names

`from prices import net_price` copies the name `net_price` into your file, so you write it without the
prefix:

<PythonPanel code={examples.fromImport} files={files.prices} />

It prints `prices.py is loading` and then `50.0`: the whole file is run even when you ask for one name. Note
that the name `prices` itself is not defined by this form, only `net_price`.

## Run or imported: `__name__`

Python gives every module a variable `__name__`. In the file you run, it is the text `"__main__"`. In a
module that was imported, it is the module's own name:

<PythonPanel code={examples.names} files={files.prices} />

This prints `prices.py is loading`, then `__main__` (the name inside `main.py`), then `prices` (the name
inside the module). The Python documentation on <DocLink doc="lib:__main__" /> explains the special name.

This gives a way to keep code that should only run when the file is started **directly**. Look at the end of
`prices.py`:

```python
if __name__ == "__main__":
    print("Testing prices.py")
    print(with_vat(50))
```

When you import `prices`, `__name__` is `"prices"`, the condition is false, and neither line runs. That is why
`Testing prices.py` did not show up in the panels above. If you run `prices.py` itself, `__name__` is
`"__main__"`, so the file prints `prices.py is loading`, `Testing prices.py` and `60.0`. A module can
thereby hold a small test or demo of its own functions that does not disturb anyone who imports it. It is
described in <DocLink doc="tutorial:modules-as-scripts" />.

<Predict code={examples.predict} files={files.prices} output={'prices.py is loading\n12.0\nTrue\n'}>

`main.py` imports `prices` in two ways. Which lines are printed? What does the last line, which compares
the two names with `is`, show?

</Predict>

<TryThis>

- In the first panel, add the line `print("Net:", prices.net_price(60))` at the end. It prints `Net: 50.0`.
- In the same panel, change `prices.VAT` in the first `print` to `prices.vat`. The run stops with
  `AttributeError: module 'prices' has no attribute 'vat'`: names are case sensitive, and the module has
  no `vat` (see <DocLink doc="AttributeError" />). The message ends with the hint `Did you mean: 'VAT'?`.
- In the panel with `from prices import net_price`, replace the print line by
  `print(prices.VAT)`. The run stops with `NameError: name 'prices' is not defined`, because that form of
  import did not define the name `prices`.

</TryThis>

## Naming your file like a standard library module

The place where Python looks first for `import` is the folder of your program. A file in it **hides** a
standard library module of the same name. Here a helper called `statistics.py` is next to `main.py`, and
`main.py` wants the real <DocLink doc="lib:statistics" />:

<PythonPanel code={examples.shadow} files={files.shadow} />

The run stops with an `AttributeError`: `module 'statistics' has no attribute 'mean'`. Python imported your
file, which has `average` but no `mean`. Rename your file, for example to `stats_helpers.py`, and the real
module is found again. In a terminal, recent Python versions add a hint to the message: "consider renaming
'statistics.py' since it has the same name as the standard library module named 'statistics'". The same can
happen with `random.py` or `string.py`.

## Common mistakes

- **A file named like a standard library module.** `random.py`, `statistics.py` and many more break the
  real module, and the error shows up in a different place (an `AttributeError` or a failing import) than
  the cause. Choose names that are not in the standard library.
- **A misspelled module name.** `import price` instead of `import prices` stops with
  `ModuleNotFoundError: No module named 'price'` (see <DocLink doc="ModuleNotFoundError" />). The name must be
  the file name without `.py`, and a file name with a space or a hyphen cannot be imported at all.
- **Expecting an import to run the file again.** The second `import prices` does nothing. A change in
  `prices.py` is seen the next time the program is **started**, not during a run.
- **Code at the top of a module that does too much.** Whatever stands in the file outside functions runs on
  import, for everybody who imports it. Put such code under `if __name__ == "__main__":`.

**Takeaway:** every `.py` file is a module, named like the file without `.py`. `import prices` runs the
file once and gives you a module object, and `prices.VAT` looks a name up in it. `__name__` is `"__main__"`
in the file you run and the module's name when it is imported, so `if __name__ == "__main__":` guards code
that should only run directly. Do not name a file like a standard library module.
