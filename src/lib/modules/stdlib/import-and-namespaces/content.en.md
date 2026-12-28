<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import specs from './traces.ts';
	import traces from './traces.generated.json';
</script>

So far every tool you used was there from the start: `print`, `len`, `round`. Python has far more
tools than that, but it does not load them all into every program. They are sorted into files.
A **module** is a file of Python code with names in it: functions, values and more. Python comes
with a large set of ready-made modules, the **standard library**. It has a module for maths, one
for dates, one for random numbers and many more. You browse them in the <DocLink doc="lib:index" /> and the tutorial introduces them in <DocLink doc="tutorial:stdlib" />.

To use a module, you **import** it. The statement is described in <DocLink doc="tutorial:modules" />.

## `import math` and the dot

The module `math` holds maths tools: a value `pi`, and functions such as <DocLink doc="math.sqrt" /> for a square root.

<PythonPanel code={examples.circle} />

`import math` gives you **one** new name, `math`, and that name points to the module. The names
inside the module are not yours: they live in the module's own **namespace**, a collection of names
that belongs to one place (see <DocLink doc="glossary:namespace" />). You reach a name in it with a
dot: `math.pi` means "the name `pi` inside `math`". The output is `28.27`, `7.0` and `module`: the
module is itself a value, and its type is called `module`.

Because the names stay inside `math`, they cannot collide with yours. You can have your own
variable `pi` and still use `math.pi`.

## Three ways to import

<PythonPanel code={examples.names} />

- `import math` binds the name `math`. You write `math.floor(2.7)`, which gives `2`.
- `from math import sqrt` binds the name `sqrt` **directly** to the function inside the module. You
  write `sqrt(16)` without the prefix, which gives `4.0`. `math` itself is not bound by this line.
- `import math as m` binds an **alias**, a shorter name of your choice, to the module.
  `m.floor(2.7)` is the same call as `math.floor(2.7)`.

The last line asks `dir(math)` for the names inside the module (<DocLink doc="dir" /> gives them as a
sorted list). `"sqrt"` is in it, `"squareroot"` is not, so the line prints `True False`. `dir` is
handy when you forgot how a name is spelled.

## The memory behind the imports

Press → or **Play**. Watch the arrows from the global names.

<StepPlayer spec={specs.imports} trace={traces.traces.imports} />

Watch these steps:

- `import math` adds the name `math` to `Global`. It points to a **module** object, shown with the
  name `math`.
- `from math import sqrt` adds the name `sqrt`. It points to a function object, not to the
  module, and the module object stays where it is.
- `import math as m` adds a third name, `m`, and it points to the **same** module object as
  `math`. Importing a module again does not load a second copy. The last line prints
  `3.0 True`, because `m is math` asks whether both names point to one object.
- `math.pi * radius**2` uses the dot to find `pi` inside the module, so `area` is
  `12.566370614359172`, and `print(round(area, 2))` shows `12.57`.
- `sqrt(25)` needs no prefix, and `side` is `5.0`.

Imports go at the top of a program, as in this example, so a reader sees at once which modules it
uses.

<Predict code={examples.predict} output={"5 True\n4\n-1\n"}>

`ceil` rounds a number up and `floor` rounds it down, both to a whole number. What do the three
lines print?

</Predict>

<TryThis>

- Click **Edit code** and add `print(sqrt)` as a last line. The output ends with
  `<built-in function sqrt>`: the name `sqrt` points to a function object.
- Change `m.sqrt(9)` to `m.squareroot(9)`. The run stops with
  `AttributeError: module 'math' has no attribute 'squareroot'`.

</TryThis>

## Why `from math import *` is discouraged

`from math import *` binds **every** public name of the module at once, and then you no longer see
where a name comes from.

<PythonPanel code={examples.clash} />

Python has its own `pow`, and `pow(2, 3)` is `8`. `math` has a different `pow` that always gives a
float. After the star import, the name `pow` points to the one from `math`, so the first line
prints `8.0`: a name you used before was silently replaced. It works the other way round too:
`pi = 3` after the import replaces the `pi` that came from `math`, so the second line prints `3`,
and a `pi = 3` written before the star import would be replaced by `3.141592653589793`. Neither
case gives an error, so such a mistake is easy to miss. Import the names you need, or the module
with a prefix.

## Common mistakes

- **A misspelled module name.** `import maths` stops with
  `ModuleNotFoundError: No module named 'maths'`. A <DocLink doc="ModuleNotFoundError" /> means that
  Python found no module of that name: check the spelling.
- **A misspelled name inside a module.** `math.squareroot(4)` stops with
  `AttributeError: module 'math' has no attribute 'squareroot'`. An <DocLink doc="AttributeError" /> means the object has no such name: look it up with `dir(math)`.
  When the typo is close to a real name, Python adds a hint, as in
  `math.sqroot(4)`, which ends with `Did you mean: 'sqrt'?`.
- **Using the bare name after `import math`.** `import math` binds only `math`, so `sqrt(4)` stops
  with `NameError: name 'sqrt' is not defined`. Write `math.sqrt(4)` or import `sqrt` directly.

**Takeaway:** A module is a file of names, and the standard library is the set that ships with
Python. `import math` binds one name that points to the module and you reach its names with a dot,
`from math import sqrt` binds a name directly, `import math as m` gives the module a second name,
and a star import hides where names come from. The <DocLink doc="lib:index" /> lists them all.
