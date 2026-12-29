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

You know the list comprehension: `[expr for x in items]` builds a new list. The same idea works
for the other collections, and a comprehension can do a little more than you have seen. This module
adds dict and set comprehensions, shows where a choice between two values goes and where a filter
goes, and reads a comprehension with two `for` parts. The reference is
at <DocLink doc="reference:comprehensions" />.

## A dict comprehension

Curly braces and a `key: value` pair before the `for` make a **dict comprehension**: it builds a
new dict. Here every
price is lowered by 1, and `.items()` hands out each name together with its price:

<PythonPanel code={examples.sale} />

The first line printed is `{'tea': 3, 'coffee': 5, 'cake': 4}`, the second is the unchanged
`prices`, `{'tea': 4, 'coffee': 6, 'cake': 5}`. A comprehension builds something new and leaves its
source alone. Press → or **Play**:

<StepPlayer spec={specs.sale} trace={traces.traces.sale} />

Watch these steps:

- `prices` points to a dict with three entries.
- The comprehension runs inside line 2: the player stays on that line for four steps and `sale` does not
  exist yet. Nothing of the dict that is being built is visible.
- In one step `sale` appears, pointing to a **second** dict with the new values. `prices` still
  points to the first one, unchanged.

Any iterable works as the source. `{name: len(name) for name in names}` with
`names = ["Ada", "Grace", "Linus"]` gives `{'Ada': 3, 'Grace': 5, 'Linus': 5}`:

<PythonPanel code={examples.lengths} />

If two rounds make the same key, the later value wins, as with any dict assignment.

## A set comprehension

Curly braces with a **single** expression, no colon, build a **set comprehension**: a set of the
results, with every duplicate gone. A set has no order you can rely on, so the example prints
`sorted(...)` of it:

<PythonPanel code={examples.letters} />

The first line is `['apple', 'avocado', 'banana']`: five words, but `Apple` and `apple` become
the same lower-case string, and so do `Banana` and `banana`. The second line is `['a', 'b']`, the
distinct first letters. The last line shows a trap: `{}` alone is an empty **dict**, not a set
(`<class 'dict'> <class 'set'>`). An empty set is written `set()`. See <DocLink doc="set" /> and
also <DocLink doc="dict" />.

## A choice per item, or a filter

Two different things look similar. Both use `if`, but they sit in different places and do different
jobs. This is a **conditional expression**, `a if condition else b` (see
also <DocLink doc="reference:conditional" />): it is **one value** that is `a` or `b`. Put in front of
the `for`, it changes every item, and the result has as many items as the source. An `if` at the
**end** is a filter: it decides whether an item takes part at all, and the result may be shorter.

<PythonPanel code={examples.labels} />

The first list is `['odd', 'even', 'odd', 'even', 'odd']`, five items for five numbers. The second
is `[2, 4]`. The filter has **no `else`**: an item that fails the test is simply left out.

<Predict code={examples.predictLabels} output={'[0, 80, 50]\n[80, 50]\n'}>

Both lines use the same numbers and the same test, in a different place. What do the two lines
print?

</Predict>

## Two `for` parts

A comprehension may have a second `for`. The parts read in the same order as the nested loops you
would write, outer one first:

<PythonPanel code={examples.flatten} />

Both lines print `[1, 2, 3, 4, 5, 6]`: the list of lists is **flattened** into one list. In
`[x for row in grid for x in row]`, `for row in grid` is the outer loop and `for x in row` the inner
one; what is collected is written first, as before. This is also in
the tutorial section <DocLink doc="tutorial:nested-list-comprehensions" />. With more than two levels, or a condition on
each, a plain loop reads better.

## What stays inside

The loop variable of a comprehension exists only inside it. After the comprehension it is gone, so
this program prints the list and then stops with an error:

<PythonPanel code={examples.inside} />

The output is `[2, 4, 6]`, followed by `NameError: name 'n' is not defined`
(<DocLink doc="NameError" />). A `for` loop, in contrast, leaves its variable behind.

<TryThis>

- In the `sale` program, change `price - 1` to `price * 2`. The new dict is
  `{'tea': 8, 'coffee': 12, 'cake': 10}`.
- Add `if price > 4` at the end of the dict comprehension. Only `coffee` and `cake` remain.
- In the `letters` program, replace `sorted({...})` by `len({...})` for the lower-cased words. It
  prints `3`.

</TryThis>

## A glimpse of what comes next

Put the same comprehension without square brackets inside a call and you get a **generator expression**
(<DocLink doc="glossary:generator-expression" />):

<PythonPanel code={examples.genexp} />

This prints `55`, the sum of the squares (<DocLink doc="sum" />). `sum` gets the squares one at a
time, and no list is built in between. The module on generators explains how.

## Common mistakes

- **`{}` for an empty set.** It makes an empty dict. Write `set()`.
- **Putting the filter in front.** `[n if n % 2 == 0 for n in nums]` is a syntax error:
  `expected 'else' after 'if' expression`. A choice needs an `else`; a filter goes at the end
  without one.
- **Expecting the loop variable afterwards.** It does not exist outside the comprehension, as the
  `NameError` showed.
- **Swapping the `for` parts.** Write them in the order of the nested loops: outer first.
- **Cramming too much in.** Three levels or several conditions are easier to read as a loop.

**Takeaway:** `{k: v for ...}` builds a dict and `{expr for ...}` a set. `a if c else b` in front
of the `for` changes each item; `if c` at the end filters. Several `for` parts read like nested
loops, and the loop variable stays inside.
