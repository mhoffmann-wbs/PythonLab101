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

You know parameters and arguments from the last module. Python has several ways to match the
arguments of a call to the parameters of the function; this module shows them, and one trap.

## Positional, keyword and default

- A **positional argument** is matched by its place: the first argument goes to the first parameter,
  the second to the second, and so on.
- A **keyword argument** is matched by name: `unit="litre"` goes to the parameter called `unit`,
  wherever it stands. Keyword arguments make a call readable and let you skip parameters.
- A **default value** is written in the `def` line, `quantity=1`. If a call gives no argument for
  that parameter, the default is used. Parameters without default come first.

<PythonPanel code={examples.describe} />

The output is `1 cup of tea`, `2 kg of flour` and `1 litre of milk`. In the first call only `item`
is given, and `quantity` and `unit` use their defaults. The second passes all three by position.
The third passes `item` by position and skips `quantity`, whose default `1` stays, with `unit` by
keyword. The f-string builds the returned text from the three names. The options are described
in <DocLink doc="tutorial:default-args" /> and <DocLink doc="tutorial:keyword-args" />.

<Predict code={examples.predict} output={"['x']\n['x', 'y']\n"}>

`add` appends an item to the list `items` and returns it. The second parameter has a default, an
empty list. As in the chapter on lists, `append` changes the list in place. The two calls
below each give only an item. What do the two lines print?

</Predict>

## The default that is shared

The result surprises most people: the second call returns `['x', 'y']`. A default value is made
**once**, when the `def` line runs, and not again for every call. The step-through shows where it
lives. Press → or **Play**.

<StepPlayer spec={specs.trap} trace={traces.traces.trap} />

Watch these steps:

- After `def add(item, items=[])` has run, the **function object** `add` holds the empty list as
  its default for `items`. The arrow from the function to the list is that default.
- In the first call the frame `add` has `items` pointing to the very same list: no argument was
  passed, so the default is used. `append` changes this list, and `first` gets the same list back.
- In the second call `items` points to the same list again, which still holds `'a'`. It now also
  holds `'b'`, and `first` and `second` are two names for one list.

A default that is a changeable value (a list, a dictionary) is shared by all calls that use it. The
usual fix is the default `None` and a fresh list made inside the function. `is None` asks whether
a name points to `None`:

<PythonPanel code={examples.fixed} />

The output is `['x']` and `['y']`: each call that gets no list makes its own.

<TryThis>

- Run the fixed version and call `add("z", ["a"])`: a list you pass in is used as it is.
- In the step-through, press **Edit code**, call `add("b", [])` in the second call and step through.
  Does `first` change?

</TryThis>

## Documenting a function: the docstring

A function you use often deserves a short description. If the first line of the body is a string,
Python keeps it as the function's **docstring**, its documentation. By convention it uses triple
quotes `"""` and says in one sentence what the function does. The built-in function `help` prints
the documentation of a function: its **signature** (the name with its parameters) and the
docstring. See <DocLink doc="tutorial:docstrings" /> and <DocLink doc="help" />.

<PythonPanel code={examples.documented} />

`help(area)` prints `Help on function area in module __main__:`, then the signature
`area(width, height)` and the docstring below it. `__main__` is the name Python gives to the program
that is running. The docstring changes nothing about the call: `area(4, 5)` is still `20`.

## Keyword-only parameters

A `*` on its own in the parameter list means: every parameter after it must be passed **by
keyword**. In `def pay(amount, *, tip=0):`, `pay(20, tip=3)` works, but `pay(20, 3)` is refused,
because a bare `3` could be a mistake. Such parameters are **keyword-only**; they make calls
readable where a number alone would say nothing.

<PythonPanel code={examples.keywordOnly} />

The output is `20` and `23`. Now you can read the signatures of built-in functions. `help(sorted)`
shows `sorted(iterable, /, *, key=None, reverse=False)`:

- A `/` means the reverse: the parameters before it are **positional-only**. You write
  `sorted([3, 1, 2])`, never `sorted(iterable=[3, 1, 2])`.
- After the `*`, `key` and `reverse` are keyword-only and have defaults: `reverse=True` must be
  written with its name.

<PythonPanel code={examples.helpSorted} />

The last line prints `[3, 2, 1]`. The tutorial describes `/` and `*`
under <DocLink doc="tutorial:special-parameters" />.

## Common mistakes

- **A changeable default.** `items=[]` is shared between calls, as above. Use `None` and make the
  list in the function. Numbers, text and `None` can't change in place, so they are safe defaults.
- **Missing arguments.** `describe()` stops with
  `TypeError: describe() missing 1 required positional argument: 'item'`. Too many arguments get
  `TypeError: describe() takes from 1 to 3 positional arguments but 4 were given`, and a keyword
  that is no parameter gets `TypeError: describe() got an unexpected keyword argument 'size'`.
- **A keyword-only parameter passed by position.** `pay(20, 3)` stops with
  `TypeError: pay() takes 1 positional argument but 2 were given`. Write `pay(20, tip=3)`.
- **A positional argument after a keyword argument.** `describe(unit="kg", "flour")` is refused
  before anything runs: `SyntaxError: positional argument follows keyword argument`. Put the
  positional ones first.

**Takeaway:** Arguments match parameters by position or, with `name=value`, by name. A default value
in the `def` line is used when the call gives no argument. Defaults are made once, so never use a
changeable default such as `[]`; take `None` and build the list inside.
A docstring documents a function for `help`; parameters after a `*` must be passed by keyword, those
before a `/` by position.
