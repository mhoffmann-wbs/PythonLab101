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

You already turn one list into another with a comprehension. Python also has two built-in functions
for the same two jobs: <DocLink doc="map" /> **applies a function to every item**, and <DocLink doc="filter" /> **keeps the items for which a function gives a true value**. Both take the
function first and the items second: `map(function, items)`. You pass the function itself, with no
parentheses after its name, so `map` can call it for you. The guide <DocLink doc="howto:functional" />
tells more about this style.

## Step by step through memory

Here `map` calls `to_celsius` for each temperature. `list(...)` around it collects the results.
Press → or **Play**.

<StepPlayer spec={specs.convert} trace={traces.traces.convert} />

Watch these steps:

- `to_celsius` is defined on line 1 and only waits. Nothing calls it from your code: there is no
  `to_celsius(...)` with parentheses anywhere.
- `list(map(...))` makes the calls. The frame `to_celsius` appears three times, with `f` set to `50`,
  then `68`, then `86`, and each call returns a value (`10`, `20`, `30`).
- Only then does `celsius` get its name: one new list `[10, 20, 30]`, and `temps` is unchanged.

## With a named function or a lambda

Any function works: your own, a built-in such as `int`, or a method taken from its type such as <DocLink doc="str.strip" />. `str.strip` is the function behind `" ada ".strip()`, and you can pass it
to `map` to strip every string in a list. A lambda from the last module works too.

<PythonPanel code={examples.named} />

The output is `[4, 8, 15]` and `['ada', 'bob']`. The first `map` applies <DocLink doc="int" /> to each
piece of <DocLink doc="str.split" />'s result, so you get numbers instead of text. `filter` works in
the same way, with a function that answers true or false:

<PythonPanel code={examples.warm} />

It prints `[25, 31]`: only the temperatures above 20 are kept. The function is called on each item,
and the item itself (not the function's answer) goes into the result.

## An iterator, not a list

`map(...)` and `filter(...)` do not give you a list. They give you an **iterator**: an object that hands
out one item at a time when asked, and works out each item only when it is asked
(<DocLink doc="glossary:iterator" />, <DocLink doc="types:iterator" />). That is why the step-through
needed `list(...)`: the calls happened while `list` asked for the items. If you print a `map` object,
you see only something like `<map object at 0x…>`, where the number is a memory address that changes
from run to run.

You have met this idea in the csv module: <DocLink doc="next" /> asks an iterator for its next item.

<PythonPanel code={examples.iterator} />

The output is `1`, `2`, `[3]` and `[]`. Two items were taken with `next`, and `list` collected what
was left. An iterator is **used up** after one pass: it does not go back, so asking again gives
nothing. If you need the items twice, make a list first and use that list.

<Predict code={examples.predict} output={'[2, 4, 6]\n[]\n'}>

The same `map` object is turned into a list twice. What do the two lines print?

</Predict>

## Or a comprehension?

Every `map` and `filter` can also be written as a list comprehension, with the same result:

<PythonPanel code={examples.comprehension} />

The output is `[4, 8, 15]` and `[25, 31]`. Which one to use is mostly taste:

- `map(int, parts)` reads well when a **named function** already exists: the name says what happens.
- When you would need a **lambda**, the comprehension is usually easier to read: `[t for t in temps if t > 20]`
  against `list(filter(lambda t: t > 20, temps))`.
- A comprehension gives a list right away. `map` and `filter` give an iterator you may still need to
  wrap in `list(...)`.

One more trick: `filter(None, items)` uses the items themselves as their own test and drops every
item that is **falsy**, such as `""`, `0` or `None` (see <DocLink doc="types:truth" />).

<PythonPanel code={examples.truthy} />

It prints `['ada', 'bob']`: the empty strings are gone.

## any and all

Two more built-ins answer a yes or no question about many items. <DocLink doc="any" /> is `True` if **at
least one** item is true, and <DocLink doc="all" /> is `True` if **every** item is true. They pair well
with `map`:

<PythonPanel code={examples.anyAll} />

The output is `True`, `False`, `False`, `True`. In `["go", "42", "stop"]` one word is all digits
(<DocLink doc="str.isdigit" />), but not every word is. On an **empty** input, `any([])` is `False`
(there is no item that is true) and `all([])` is `True` (there is no item that is false). That last one
surprises many people, but it follows from the definition.

They also **stop as soon as the answer is known**: `any` stops at the first true item, `all` at the
first false one. With `map` feeding them, the rest is never even computed:

<PythonPanel code={examples.shortCircuit} />

The function prints `checking 3`, then `checking 20`, and then `any` says `True`. The `7` is never
checked, because one true item was enough.

<TryThis>

- In the `shortCircuit` example, change `any` to `all`. It prints `checking 3` and `False`: the first
  item is already false, so nothing else is checked.
- In `warm`, change the `>` to `<` and see which temperatures are kept.
- Wrap `map(int, ["1", "2", "3"])` in `print(...)` without `list`. What do you see?

</TryThis>

## Common mistakes

- **Printing a `map` or `filter` object.** You get `<map object at 0x…>` and not the items. Wrap it in
  `list(...)` to look at them.
- **Using the iterator twice.** The second pass is empty, as in the Predict. Store the result in a
  list if you need it again.
- **Calling the function yourself.** `map(to_celsius(), temps)` fails with
  `TypeError: to_celsius() missing 1 required positional argument: 'f'`. Pass the function without
  parentheses: `map(to_celsius, temps)`.
- **Mapping over a string that is not split.** `map(int, "4 8")` goes through single characters, and
  the space fails with `ValueError: invalid literal for int() with base 10: ' '`. Use `.split()` first.

**Takeaway:** `map(function, items)` applies a function to every item and `filter(function, items)`
keeps the items for which it is true; both give a one-pass iterator that you wrap in `list(...)`.
Use them with a named function, and a comprehension when you would need a lambda. `any` and `all`
ask whether some or every item is true, and stop as soon as the answer is clear.
