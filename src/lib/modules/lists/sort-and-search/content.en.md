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

Lists often arrive in the order things happened: the lap times of a race, the prices as they were
typed in. This module puts such a list in order, finds its smallest and largest values, and looks
for a value in it.

## Two ways to sort

Python has two tools for sorting numbers from small to large, and they differ in one important way.

- `sorted(times)` is a function. It builds a **new** list in order and leaves `times` as it was.
- `times.sort()` is a **method**, a function that belongs to a list and is called with a dot. It
  rearranges the list **in place**: the same list object, now in a new order. It hands back nothing,
  that is, the value `None`.

Both take the option `reverse=True` for the order from large to small. The options are described
in <DocLink doc="howto:sorting" />, and the function itself in <DocLink doc="sorted" />.

<PythonPanel code={examples.order} />

The first line is `[11.9, 12.1, 12.8, 13.4]` from `sorted(times)`. The second is
`[12.8, 11.9, 13.4, 12.1]`: `times` is still as typed. After `times.sort()` it prints
`[11.9, 12.1, 12.8, 13.4]`, and after `times.sort(reverse=True)` it prints `[13.4, 12.8, 12.1, 11.9]`.

## A new list, or the same list

Press → or **Play**. Watch which names point to which list object.

<StepPlayer spec={specs.order} trace={traces.traces.order} />

- After `ranked = sorted(times)` there are **two** list objects: `times` is untouched, and `ranked`
  points to a new list with the same numbers in order.
- `same = times` adds a second name to the first list: no new object, as with every assignment of a
  list.
- `times.sort()` changes the first list in place. Both `times` and `same` now show the sorted
  numbers, because they are one object. `ranked` was never connected to it and does not change.
- `result` holds `None`: `sort()` gave nothing back. The last line prints `None`.

<Predict code={examples.predict} output={'None\n'}>

A common slip: the programmer wants the sorted list and assigns the result of `sort()` back to the
name. What does the last line print?

</Predict>

The method sorted the list and returned `None`, and the assignment then made `times` point to
`None`. The list itself is lost. Write `times.sort()` on a line of its own, or use
`times = sorted(times)`.

## Smallest, largest, total

`min()`, `max()` and `sum()` look at a whole list and give back one value. They do what the
accumulator and maximum loops of the loop patterns do by hand (see <DocLink doc="min" />, <DocLink doc="max" />
and <DocLink doc="sum" />). With `len()` you can get an average.

<PythonPanel code={examples.extremes} />

The output is `11.9`, `13.4`, `4` and `12.55`: the fastest time, the slowest, the number of times,
and their sum divided by that number.

Sorting works on text too. The words go in alphabetical order, with all capital letters before the
lower-case ones, so `"Zoe"` comes before `"amy"`. The option `key=len` sorts by the result of `len()`
for each item, here the length of the word. To turn a list around without sorting, use
`reversed()`; it needs `list(...)` around it to give a list again (<DocLink doc="reversed" />). The
method `times.reverse()` turns a list in place, and like `sort()` it returns `None`.

<PythonPanel code={examples.words} />

The three lines are `['apple', 'fig', 'kiwi', 'pear']`, `['fig', 'pear', 'kiwi', 'apple']` (shortest
first; words of equal length stay in their old order) and `['kiwi', 'apple', 'pear', 'fig']`, the
original list from the end.

## Is it there? Where?

- `x in items` is `True` if the value is somewhere in the list, otherwise `False`
  (<DocLink doc="reference:membership" />).
- `items.index(x)` is the position of the **first** match, counted from 0.
- `items.count(x)` is how often the value occurs.

<PythonPanel code={examples.search} />

The output is `True`, `False`, `0` and `2`: `12.1` is in the list, `9.9` is not, the first `12.8` is
at position 0, and `12.8` occurs twice. The methods of lists are listed
in <DocLink doc="tutorial:more-on-lists" /> and <DocLink doc="types:list" />.

## Searching by hand

Behind `in` and `index()` there is an **algorithm**, a fixed recipe of steps: look at the items one
after the other until you find the one you want or run out. This is a **linear search**. Writing it
yourself is a good exercise, because the same idea is behind many tasks. The program starts with `position = -1`, a common signal for "not found". When the loop finds the
target, it stores the position in `position` and leaves the loop with `break`.

<PythonPanel code={examples.find} />

The output is `2`: the loop stops early at 13.4, since `break` ends the loop. For a target such as
`9.9` it has to look at all four items and `position` stays `-1`. The longer the list, the more work: a list of a million
items may take a million steps.

<TryThis>

- In the first panel, add `times.reverse()` and print `times`: the list is turned in place.
- Change the `key=len` line to `key=len, reverse=True`: the longest words come first.
- Change `target` to `11.9`, then to `9.9`, and count the rounds the loop needs each time.

</TryThis>

## Common mistakes

- **Assigning the result of `sort()`.** `times = times.sort()` leaves `None` in `times`, and a
  later `times[0]` stops with `TypeError: 'NoneType' object is not subscriptable`. The same goes for
  `reverse()`.
- **`index()` on a missing value.** `times.index(9.9)` stops with
  `ValueError: list.index(x): x not in list` (<DocLink doc="ValueError" />). Ask `if 9.9 in times:`
  first, or use the search loop above.
- **Sorting mixed types.** `sorted([3, "two", 1])` stops with
  `TypeError: '<' not supported between instances of 'str' and 'int'`: Python can't tell whether
  text is smaller than a number.
- **Expecting `sorted()` to change the list.** It only builds a new one. If you don't use the
  result, nothing seems to happen.

**Takeaway:** `sorted(items)` returns a new sorted list and leaves `items` alone; `items.sort()`
sorts the same list and returns `None`, so never assign it. `min`, `max` and `sum` summarise a list,
`in`, `index()` and `count()` search it, and a loop that checks one item after the other is a linear
search.
