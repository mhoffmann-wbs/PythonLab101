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

In Python a function is an object, just like a number or a list. You can give it to another function as an argument, and the other function decides when to call it. You already did this with `sorted(words, key=len)`. This module explains what that really does and shows a way to write a very small function right where you need it.

## A function as a value

Look at the two ways to write the option `key`:

- `key=len` names the function `len` and hands it over **without calling it**. There are no brackets.
- `key=len()` would call `len` right now, with nothing to measure.

`sorted` then calls the function you handed over once for every item and sorts the items by the results. A function used this way is called a **key function** (see <DocLink doc="glossary:key-function" /> and <DocLink doc="howto:sorting-key" />). The method `str.lower` is another one: it turns a word into lower case, so the words are compared without regard to capital letters.

<PythonPanel code={examples.passing} />

The three lines are `['Fig', 'apple', 'kiwi', 'pear']` (capital letters first), `['Fig', 'pear', 'kiwi', 'apple']` (by length; words of equal length stay in their old order) and `['apple', 'Fig', 'kiwi', 'pear']` (by lower-case word, so `"apple"` comes before `"Fig"`). The list `words` itself is not changed. The functions are described in <DocLink doc="sorted" />, <DocLink doc="len" /> and <DocLink doc="str.lower" />.

Run this one:

<PythonPanel code={examples.brackets} />

`len()` is called at once, without an argument, and fails with `TypeError: len() takes exactly one argument (0 given)`. The mistake is the brackets: they mean "call it now". Leave them off to hand over the function itself.

## lambda: a function without a name

Sometimes the key you need does not exist as a ready-made function, for example "the second item of each tuple". You could write a `def` for it, but for one use that is a lot of ceremony. A **lambda** is a small function written in one expression (<DocLink doc="glossary:lambda" />), for example `lambda pair: pair[1]`.

After the word `lambda` come the parameters, then a colon, then **one expression**. Its value is what the function returns. There is no `return` keyword and no room for statements such as assignments or `if` blocks. The result is the same kind of object as a function made with `def`; it only has no name of its own (<DocLink doc="tutorial:lambda" />, <DocLink doc="reference:lambda" />).

## Step by step through memory

Press → or **Play**. Watch the frames that appear and go away inside the one `sorted(...)` line.

<StepPlayer spec={specs.key} trace={traces.traces.key} />

- `sorted` calls the lambda **once per item**, so there are three calls. Each call gets its own frame, named `<lambda>`, holding the parameter `pair`.
- The first call gets `("pear", 3)` and returns `3`, the second gets `("fig", 1)` and returns `1`, the third gets `("kiwi", 2)` and returns `2`. After each return the frame goes away.
- Now `sorted` has the keys `3`, `1`, `2`. It puts the items in the order of their keys, so `("fig", 1)` is first. The items themselves are what end up in `by_count`; the keys are thrown away.

## Typical uses

<PythonPanel code={examples.pairs} />

The first line sorts by the count and gives `[('fig', 1), ('kiwi', 2), ('pear', 3)]`. With `reverse=True` the last line is `[('pear', 3), ('kiwi', 2), ('fig', 1)]`. A dict's `.items()` gives pairs like these, which is how you sort a dict by its values. `max` and `min` accept a `key` too, and pick the item with the largest or smallest key (<DocLink doc="max" />, <DocLink doc="min" />). A key may even be a tuple, for example `(city, name)`: Python compares the first parts and looks at the second part only when the first ones are equal.

<PythonPanel code={examples.dicts} />

The output is `[('Ben', 30), ('Cy', 21), ('Ana', 12)]` (highest score first), then `Finn` (the oldest), then `Eli` (the youngest; `Gia` is as old, and `min` returns the first of equal items), and finally `['Eli', 'Dana', 'Finn', 'Gia']`: Bern before Oslo, and inside Oslo ordered by name. Sorting a list is also described in <DocLink doc="howto:sorting" /> and for `list.sort` in <DocLink doc="types:list" />.

<Predict code={examples.predict} output={"['Bo', 'Cy', 'Ada']\nCy\n"}>

The first line sorts the names by length, the second picks the name whose **last letter** is the largest. What do the two lines print?

</Predict>

The two names `Bo` and `Cy` both have length 2, so they keep their order, and `Ada` is longer. The last letters are `o`, `a`, `y`, and `y` is the largest, so `max` returns `Cy`.

<TryThis>

- Above the list, write a function `second(pair)` with `def` that returns `pair[1]`, and use `key=second` instead of the lambda. The result is the same: a lambda is a function made on the spot.
- Print `type(second)` and `type(lambda pair: pair[1])`. Both show `<class 'function'>`, the same type.

</TryThis>

## When to use def instead

PEP 8, Python's style guide, says not to store a lambda under a name (as in `double = lambda x: x * 2`). If a function deserves a name, write a `def`: its name shows up in error messages and it can be several lines long. A lambda belongs **inline**, as an argument, where it is used once. If it gets long or hard to read, use a `def` and pass the name.

## Common mistakes

- **Brackets after the function in `key=`.** `key=len()` calls the function at once and fails with a `TypeError` (<DocLink doc="TypeError" />). Write `key=len`.
- **Using `return` or a statement in a lambda.** Write only the expression: `lambda pair: pair[1]`, not `lambda pair: return pair[1]` (a `SyntaxError`).
- **Expecting `sorted` to change the list.** It returns a new one. `max` and `min` return an item, not its key.

**Takeaway:** A function is an object you can pass without calling it. `lambda params: expression` makes a small unnamed function; `sorted`, `max` and `min` call it once per item through `key=` and compare the results. Give a function a name with `def`, never by assigning a lambda.
