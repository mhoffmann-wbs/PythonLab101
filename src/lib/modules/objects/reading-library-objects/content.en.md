<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

You now know what an object is, how a class builds one and how to call its methods. This module is
about the skill you use every time you meet an object somebody else wrote: **reading** it. What does
it print? How do you use it? And how do you find out what it can do when nobody has explained it
to you? Many libraries, for data and for machine learning, are used in exactly this way.

## How an object prints

You have printed objects from the standard library before. Each prints a helpful text. An instance
of a class you write yourself does not, unless you ask for it.

<PythonPanel code={examples.show} />

The first four lines are readable: `Counter({'a': 2, 'b': 1})`, the date `2026-03-14`, the time
span `2 days, 0:00:00` and the path `data/notes.txt`. The last line is a plain instance of an empty
class `Box`, and Python only knows the class name and where the object lives in memory:
`<__main__.Box object at 0x…>`. The `__main__` is the name of your own program, and the number
after `0x` is a memory address that **differs from run to run**, so never rely on it.

Python asks an object for text in two ways, each through a **special method** whose name starts and
ends with two underscores (see <DocLink doc="reference:special-methods" />):

- `__repr__` gives the **unambiguous** text for programmers. It is used by <DocLink doc="repr" />,
  by the interactive prompt, and for every object **inside** a list, dictionary or other container.
  Ideally it looks like the code that builds the object: `Point(x=1, y=2)`. See <DocLink doc="object.__repr__" />.
- `__str__` gives the **friendly** text, used by <DocLink doc="print" /> and <DocLink doc="str" />.
  See <DocLink doc="object.__str__" />.

You write both as methods of the class, and both must **return** a string.

<PythonPanel code={examples.repr} />

The class has only `__repr__`, and `print` uses it too: Python falls back to `__repr__` when there is
no `__str__`. A list shows its objects with `__repr__`, giving `[Point(x=1, y=2)]`. In an f-string,
`{p!r}` asks for the `repr` of the value instead of its `str`.

<PythonPanel code={examples.str} />

With both methods, `print(t)` shows the friendly `21 degrees`, while `repr(t)` and the list show
`Temperature(21)`. Library classes do the same: `print(date(2026, 3, 14))` shows `2026-03-14`, but
`repr` of that date, and a list holding it, show `datetime.date(2026, 3, 14)`, and the `repr` of a
path is `PosixPath('data/notes.txt')` (on Windows `WindowsPath(...)`).

<Predict code={examples.predict} output={"Pair(1, 'x')\n[Pair(1, 'x'), Pair(1, 'x')]\n"}>

`Pair` has only a `__repr__`, which uses `!r` for both values. What do the two `print` calls show?
Look closely at the quotes around `x`.

</Predict>

## The library pattern: create, change, read

Objects from libraries are usually used in four steps: **create** the object, **configure** it with
arguments, call **methods that change its state**, then **read the results**. Many data science
libraries use the same method names: `fit(data)` makes an object learn something from the data, and
`predict(...)` uses what it learned. A tiny class in the same style makes the pattern visible.

<PythonPanel code={examples.model} />

- `MeanModel()` creates the object. It has no `mean_` yet: the class has no `__init__`, so nothing is stored until `fit` runs.
- `model.fit(data)` **changes the object**: it stores the average in `self.mean_`. The name ends with
  an underscore by library convention: a value **learned from the data** by `fit`, not given by
  you.
- `model.predict(2)` reads that state and returns a new list. The `[self.mean_] * n` repeats the
  average `n` times.
- `fit` ends with `return self`, so `model.fit(data) is model` is `True`: the call hands the same
  object back. That allows **chaining**: `MeanModel().fit(data).predict(2)` creates, fits and
  predicts in one line, because `.predict` is called on whatever `fit` returned.

## Exploring an unknown object

When you meet an object you do not know, ask it:

<PythonPanel code={examples.explore} />

- `type(model)` shows its class: `<class '__main__.MeanModel'>`. See <DocLink doc="type" />.
- `dir(model)` lists all attribute names, including many that start with `_`. The list
  comprehension keeps those without an underscore, the ones meant for you:
  `['fit', 'mean_', 'predict']`. See <DocLink doc="dir" />.
- `vars(model)` shows the data stored in the object, here `{'mean_': 4.0}`. It lists data, not
  methods. See <DocLink doc="vars" />.
- `hasattr(model, "median_")` asks whether an attribute exists (`True` or `False`), and
  `getattr(model, "median_", "unknown")` reads it with a default instead of stopping with an error.
  See <DocLink doc="hasattr" /> and <DocLink doc="getattr" />.
- `help(model)` prints the documentation of the object, and its output is long, so try it in the
  sandbox. See <DocLink doc="help" />. For library objects, the documentation on the web is the
  best place to read what each method expects and returns.

<TryThis>

- In the `str` panel, delete the whole `__str__` method and run again. `print(t)` now shows
  `Temperature(21)`.
- In the exploring panel, change the model line to `model = MeanModel()` (without `.fit(...)`)
  and run. `mean_` is gone from the `dir` list and `vars` is empty (`{}`), and both
  `hasattr` calls give `False`: `fit` creates the attribute.
- Print `model.predict` without parentheses in the exploring panel and look at the output.

</TryThis>

## Common mistakes

- **A `__repr__` that prints instead of returning.** A method with `print("P")` and no `return`
  gives `None`, and `print([P()])` stops with `TypeError: __repr__ returned non-string (type NoneType)`,
  see <DocLink doc="TypeError" />. Use `return f"..."`.
- **Forgetting that `fit` changed the object.** Calling `m.fit([1, 1])` and later `m.fit([10, 10])`
  on the same object replaces what it learned: `m.mean_` is `10.0` afterwards. Make a new object for
  new data.
- **Reading `mean_` before `fit`.** `MeanModel().mean_` stops with
  `AttributeError: 'MeanModel' object has no attribute 'mean_'`, see <DocLink doc="AttributeError" />.
  The attribute only exists after `fit` ran.
- **Confusing a method and its result.** `model.predict` without parentheses is the method itself,
  and prints as `<bound method MeanModel.predict of <__main__.MeanModel object at 0x…>>`. The result
  needs the call: `model.predict(1)`.

**Takeaway:** `print` uses `__str__` and falls back to `__repr__`, which containers and the prompt
use; write `__repr__` to look like the code that builds the object. Library objects are created,
changed by methods such as `fit` (which often return `self`, so calls can be chained) and then
read; to explore an unknown one use `type`, `dir`, `vars`, `hasattr`, `getattr`, `help` and the
documentation.
