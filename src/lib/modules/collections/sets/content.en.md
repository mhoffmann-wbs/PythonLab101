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

Sometimes you only care whether a value is there, not where. Who is on the guest list? Which
numbers were drawn? A **set** holds each value **once**, with no order and no index: there is no
"first item" and `guests[0]` does not exist. You write one with curly braces, `{1, 2, 3}`, and it
is described in <DocLink doc="tutorial:sets" />.

## Each value once, and quick questions

A set throws duplicates away on its own, so `set(numbers)` is the shortest way to remove them
from a list. `add(x)` puts a value in (nothing happens if it is already there), and two methods take
one out: `remove(x)` stops with an error if `x` is missing, `discard(x)` quietly does nothing.
`x in s` asks whether a value is in the set, and `len(s)` counts the values.

<PythonPanel code={examples.basics} />

The output is `{1, 2, 3}` and `3`: the list had five numbers but only three different ones. After
`add(5)` and `add(2)` the set is `{1, 2, 3, 5}`, because `2` was already in it. `discard(9)` does
nothing, and `remove(3)` leaves `{1, 2, 5}`. Then comes `True`, then `set()`, and last
`<class 'dict'>`.

An empty set is written `set()`, not `{}`: empty curly braces make a **dict**, a different
collection that comes in the next module.

About the printed order: small whole numbers usually come out in order, but Python does not
promise any order for a set, and sets of text can come out in a different order each time the
program starts. So when you print a set of text, wrap it in <DocLink doc="sorted" /> to get a
list in a fixed order, as the next example does.

## Combining sets

Sets can be combined like the circles of a Venn diagram. Say two parties had these guests:

- `a | b` is the **union**: everyone who is in `a` or in `b` (or both).
- `a & b` is the **intersection**: only those in both.
- `a - b` is the **difference**: those in `a` who are not in `b`.

<PythonPanel code={examples.guests} />

The output is `['Ada', 'Ben', 'Cleo', 'Dan']`, then `['Ada', 'Cleo']`, then `['Ben']`, then
`['Dan']`, then `3`. `Ada` was written twice in `tuesday`, but a set keeps her once, so `tuesday`
has three values. Note that `a - b` and `b - a` are not the same: the difference depends on the
order.

The step-through uses small numbers instead, as ticket numbers drawn on two days. Press → or
**Play**.

<StepPlayer spec={specs.tickets} trace={traces.traces.tickets} />

Watch these steps:

- `tuesday = {3, 4, 4}` holds only `3` and `4`: the second `4` was dropped.
- `monday | tuesday` builds a **new** set, `{1, 2, 3, 4}`, and `monday & tuesday` another new one,
  `{3}`. The two originals are left as they were.
- `monday.add(2)` changes nothing, as `2` is already in. `monday.discard(1)` changes `monday`
  itself, to `{2, 3}`.
- `both` and `common` stay as they were made: later changes to `monday` do not reach them.

<Predict code={examples.predict} output={"{2, 3}\n{1}\n{1, 2, 3, 4}\n"}>

Two sets of numbers are combined with `&`, `-` and `|`. What do the three `print` lines show?

</Predict>

<TryThis>

- In the first panel, change `unique.remove(3)` to `unique.remove(9)`. Run it: Python stops
  with a <DocLink doc="KeyError" />, `KeyError: 9`, because `9` is not in the set. Then write
  `unique.discard(9)` in that line instead: it runs without complaint.
- In the step-through, click **Edit code** and change `monday.add(2)` to `monday.add(7)`. Does
  `monday` grow? It does: the last `print` then shows `{2, 3, 7}`.

</TryThis>

## Only immutable values fit in a set

A set finds values fast because it does not search: from each value it works out a fixed
number, like a fingerprint, and jumps to the right place. For that, the value must never change
after it went in, or the fingerprint would no longer fit. Values that cannot change (numbers and
text, which are **immutable**) work; values that can change, such as lists, do not. Python calls
the usable ones **hashable** (see <DocLink doc="glossary:hashable" />). Try to put a list into a
set and it stops with a <DocLink doc="TypeError" />:
`TypeError: cannot use 'list' as a set element (unhashable type: 'list')`.

## Common mistakes

- **`{}` for an empty set.** `type({})` is `dict`. Write `set()`.
- **Counting on an order.** `s[0]` fails with `TypeError: 'set' object is not subscriptable`,
  and the printed order of a set is not something to rely on. Use `sorted(s)` when you need the
  values in order.
- **`set("hello")` is not `{"hello"}`.** `set` takes the items of what you give it, and a text
  has letters as items: `sorted(set("hello"))` is `['e', 'h', 'l', 'o']`, but `{"hello"}` holds the
  one word.
- **Putting a list in a set.** A set can hold text and numbers but not a list, as above.
- **`remove` of something that is not there.** It gives a `KeyError`. Use `discard` when it may be
  missing.

**Takeaway:** A set holds each value once, with no order and no index. `set(items)` drops
duplicates, `add` and `discard` change it, `in` is quick, and `|`, `&` and `-` give union,
intersection and difference as new sets. Only immutable values go in, and `{}` is a dict, so write
`set()` for an empty set.
