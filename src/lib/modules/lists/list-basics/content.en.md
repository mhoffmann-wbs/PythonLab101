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

So far each name has pointed to one value. A shopping list has four things on it, and you don't want
four separate names. Python has a value for that: a **list**. It holds any number of values, in a
fixed order, and a single name points to it. You write a list with square brackets and commas:
`["milk", "eggs", "bread", "tea"]`. The values in a list are its **items** (also called
**elements**). A list can hold any values, even mixed ones, such as `["a", 3, True]`, and `[]` is the
empty list. The details are in <DocLink doc="tutorial:lists" /> and <DocLink doc="types:list" />.

## Step by step through memory

A list is one object in memory. The name `shopping` doesn't contain the four items: it points to the
list, and the list holds the items. Press → or **Play**.

<StepPlayer spec={specs.slice} trace={traces.traces.slice} />

Watch these steps:

- After the first line, `shopping` points to **one** list object that holds the four items. As with
  the characters of a string, they are numbered from 0: the number of an item is its index. `milk` has index 0,
  `eggs` 1, `bread` 2 and `tea` 3.
- `shopping[0]` is the item at index 0, `'milk'`, and `first` points to it. A negative index
  counts from the end, as in a string: `shopping[-1]` is the last item, `'tea'`, and `shopping[-2]` the one before.
- `shopping[1:3]` is a slice, as in a string: a piece of the list from index 1 up to, but **not including**,
  index 3. It makes a **new list** with the items `'eggs'` and `'bread'`. The second list object
  appears next to the first, and `middle` points to it. The original list stays as it was.
- `len(shopping)` counts the items: `count` is `4`. The built-in function <DocLink doc="len" /> works
  for any list, and the empty list has length 0.

## Everything in one program

<PythonPanel code={examples.shopping} />

The output, line by line:

- `4`: the length. `milk tea`: the first and the last item. `print` writes the items of the two
  names with a space between.
- `['eggs', 'bread']`: the slice `[1:3]`. `['milk', 'bread']`: a slice may have a third number, the
  **step**, `[start:stop:step]`. `[::2]` leaves start and stop out (the whole list) and takes every
  second item, from index 0.
- `True` and `True`: `in` asks whether a value is an item of the list, `not in` asks the opposite.
  Both give `True` or `False`, see <DocLink doc="reference:membership" />.
- `['milk', 'eggs', 'bread', 'tea', 'jam']`: `+` joins two lists into a **new** list. `['ho', 'ho', 'ho']`: `*` with a whole number repeats a list.
- The `for` loop takes the items one by one, as it took the numbers of `range()`. It prints
  `Buy milk`, `Buy eggs`, `Buy bread` and `Buy tea`.

Indexing and slicing are described in <DocLink doc="reference:subscriptions" /> and <DocLink doc="reference:slicings" />. They work on lists the same way as on strings, where `"milk"[0]` is `'m'`. Lists, texts
and `range()` are all <DocLink doc="glossary:sequence" label="sequences" />: things with items in order.

<Predict code={examples.predict} output={"['b', 'c', 'd']\nd\n"}>

A list of five letters. The slice and the negative index follow the rules above. What do the two
lines print?

</Predict>

<TryThis>

- Print `shopping[1:]`, `shopping[:2]` and `shopping[-2:]`. Leaving out the start means "from the
  beginning", leaving out the stop means "to the end".
- Print `shopping[::-1]`. A negative step walks backwards.
- Change the loop to `for item in shopping[1:3]:`. It goes over the slice only.

</TryThis>

## Numbered items, and lists from text

Sometimes you need the position of each item as well. The built-in function <DocLink doc="enumerate" />
hands the loop **pairs**: a number and an item. Two names before `in`, separated by a comma, take each
pair apart. Chapter 6 explains these pairs (they are tuples).

<PythonPanel code={examples.numbered} />

It prints `1 milk`, `2 eggs`, `3 bread` and `4 tea`. Without `start=1` the counting starts at 0, so the
numbers are the indexes. People count from 1, which is why a numbered list usually wants `start=1`.

Text often arrives as one line, and a list is easier to work with. The string
method <DocLink doc="str.split" /> cuts a text into a list of words; <DocLink doc="str.join" /> does the
opposite and glues the items of a list into one text.

<PythonPanel code={examples.words} />

The output, line by line:

- `['milk', 'eggs', 'bread', 'tea']`: `split()` without anything in the parentheses cuts at spaces,
  and several spaces in a row count as one.
- `4`: the result is an ordinary list, so `len()` and everything else above work on it.
- `milk, eggs, bread, tea`: `join` is called **on the glue**, here `", "`, and the list goes in the
  parentheses. The glue only goes between the items, not after the last one.
- `['milk', 'eggs', '', 'tea']`: with a text in the parentheses, `split(",")` cuts at each comma.
  Two commas in a row leave an empty text between them.

<TryThis>

- Remove `start=1` from the loop and run it. The numbers now go from 0 to 3.
- Glue the words with `" - ".join(words)`, then with `"".join(words)`.

</TryThis>

## Common mistakes

- **An index that doesn't exist.** The last index of a list with four items is 3, not 4. Run the
  panel below: it stops with `IndexError: list index out of range`. The last index is always
  `len(shopping) - 1`, and `shopping[-1]` gets it without counting. The error is described in the
  documentation: <DocLink doc="IndexError" />.
- **Counting the stop.** `shopping[1:3]` has two items, not three: the stop is excluded, and the
  number of items is `stop - start`. A slice never fails if it reaches too far: `shopping[1:99]`
  simply ends with the list, `['eggs', 'bread', 'tea']`.
- **Joining a list and a single value.** `shopping + "jam"` stops with
  `TypeError: can only concatenate list (not "str") to list`. Put the value in a list of its own:
  `shopping + ["jam"]`.
- **`join` on the list, or with numbers.** `words.join(", ")` stops with
  `AttributeError: 'list' object has no attribute 'join'`: the method belongs to the glue text. And
  `", ".join([1, 2, 3])` stops with `TypeError: sequence item 0: expected str instance, int found`:
  `join` glues texts only.

<PythonPanel code={examples.outOfRange} />

**Takeaway:** A list holds values in order, written `[a, b, c]`. Indexes start at 0, negative ones
count from the end, and a bad index is an `IndexError`. `[start:stop:step]` makes a new list and
excludes the stop. `len()` counts, `in` tests, `+` and `*` build new lists, and `for` visits the
items; with `enumerate()` it numbers them too. `text.split()` makes a list of words, and
`", ".join(words)` glues texts back together.
