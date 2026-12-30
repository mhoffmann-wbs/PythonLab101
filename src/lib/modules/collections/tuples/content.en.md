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

Some things belong together and never change: a date is a year, a month and a day, a point on a map
is an x and a y, a colour is a red, a green and a blue value. A list could hold them, but a list
invites you to add and remove items, and here that would be a mistake. Python has a value for a
fixed record: a **tuple**. It is described in <DocLink doc="tutorial:tuples" />.

## Writing and reading a tuple

You write a tuple with parentheses and commas: `date = (2026, 12, 28)`. It is ordered like a list,
so everything you know about reading works the same: an index (`date[0]`, `date[-1]`), a slice
(`date[1:]`, which is again a tuple), `len(date)` and `in`. Printing a tuple shows it with
parentheses.

It is the **comma** that makes a tuple, not the parentheses. `point = 3, 4` is a tuple too. That
matters at the edges: `(5)` is just the number 5 in brackets, so a tuple with one item needs a
trailing comma, `(5,)`, and `()` is the empty tuple.

The last two lines of the program below show the second use of a tuple: **unpacking**.
`year, month, day = date` takes the three items apart and gives each its own name, in order.

<PythonPanel code={examples.date} />

The output is `2026 28`, then `(12, 28)`, then `3 True`, then `28.12.2026`.

<Predict code={examples.predict} output={"3 1 2\n"}>

Three names are packed on the right of the second line and unpacked on the left, in one step. What
does the `print` show?

</Predict>

## A tuple cannot be changed

A tuple is **immutable**: once it exists, its items stay as they are
(see <DocLink doc="glossary:immutable" />; numbers and text are immutable too). There is no
`append` and no item assignment. To get a different record you build a new tuple and let the name
point to it. Press → or **Play** and watch.

<StepPlayer spec={specs.record} trace={traces.traces.record} />

Watch these steps:

- `date = (2026, 12, 28)` creates one tuple object in memory, and `date` points to it.
- `year, month, day = date` makes three names that point to the three **items**. There is still
  just one tuple, and `date` still points to it.
- `next_day = (year, month, day + 1)` builds a **second** tuple. The first one is untouched, and
  `date` still shows `(2026, 12, 28)`; `print(next_day)` shows `(2026, 12, 29)`.
- `a, b = b, a` swaps two names. Python first packs the right side into `(b, a)`, which uses
  the old values, and only then unpacks it into `a` and `b`. After it, `a` is 2 and `b` is 1.
  Without a tuple you would need a third name to hold one value meanwhile.

<TryThis>

- In the panel above, add `date[0] = 2027` after the first line. Python stops with
  `TypeError: 'tuple' object does not support item assignment`.
- Change the unpacking line to `year, month = date`. It stops with
  `ValueError: too many values to unpack (expected 2, got 3)`. The names and the items must match
  in number.

</TryThis>

## Tuple or list?

Use a **tuple** for a fixed record, where each position has its own meaning (year, month, day)
and the length does not change. Use a **list** for a collection that grows and shrinks, where the
items are all the same kind of thing (shopping items, scores). A tuple is also what you get when
you separate values with commas, and you can turn one into the other with `list(date)` and
`tuple(items)`. The type is documented as <DocLink doc="tuple" />, with the operations it shares
with lists in <DocLink doc="types:tuple" />.

## The first item and the rest

Unpacking needs as many names as there are items, unless one name has a star. `name, *scores = row`
gives the first item to `name`, and the starred name collects **all the rest**, however many there
are. The star can stand at any place, but only once: `*others, last = row` takes the last item.
See <DocLink doc="reference:assignment" />.

<PythonPanel code={examples.starred} />

The output is `Ann [9, 7, 8]`, then `8`, then `5 []`. The starred name always gets a **list**,
even when the right side is a tuple, and an empty list when nothing is left over. This is handy for
a row of data whose first item is a label and whose other items are values.

## Common mistakes

- **Trying to change a tuple.** `date[0] = 2027` gives the `TypeError` above, and `date.append(1)`
  gives `AttributeError: 'tuple' object has no attribute 'append'`. Build a new tuple, for
  example `date = (2027,) + date[1:]`, or use a list from the start.
  See <DocLink doc="TypeError" />.
- **Forgetting the comma.** `(5)` is the number 5, and `type((5))` is `int`. Write `(5,)`.
- **Unpacking into the wrong number of names.** Too few names give
  `ValueError: too many values to unpack (expected 2, got 3)`, too many give
  `ValueError: not enough values to unpack (expected 3, got 2)`.
  See <DocLink doc="ValueError" />.
- **Two stars in one unpacking.** `a, *b, *c = 1, 2, 3` is refused before anything runs:
  `SyntaxError: multiple starred expressions in assignment`. Python could not tell where `b` ends.
- **An index that is too large.** `date[5]` gives `IndexError: tuple index out of range`.

**Takeaway:** A tuple, written `(a, b, c)`, is an ordered record that cannot be changed: you read it like a
list but you replace it instead of altering it. The comma makes it, so a one-item tuple is `(5,)`.
Unpacking, `x, y = point`, gives every item a name, and `a, b = b, a` swaps two names.
`first, *rest = row` gives the first item a name and the rest as a list.
