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

A café has a price list: next to each item stands its price. You never ask for "the third price",
you ask for the price **of tea**. A list finds things by their position, which is awkward when the
thing you know is a name. A **dictionary** (type `dict`) finds things by a name you choose. It
holds **entries**, and each entry is a pair: a **key** (the name you look things up by) and the
**value** stored under it (what you get back). A phone book works the same way: name in, number
out. The dictionary is described in <DocLink doc="tutorial:dictionaries" />.

## Writing, reading and checking a dictionary

You write a dictionary in curly braces, with `key: value` pairs separated by commas:
`{"tea": 2.5, "cake": 3.0}`. Square brackets with a key look a value up, the same notation as the
index of a list, only with a key instead of a position.

- `prices["tea"]` gives the value stored under `"tea"`.
- `prices.get("coffee")` also looks a key up, but gives `None` when the key is missing instead of
  stopping. `prices.get("coffee", 0)` gives your own **default** instead of `None`.
- `"cake" in prices` is `True` when the key is there. It looks at the **keys**, never at the
  values.
- `len(prices)` counts the entries.

<PythonPanel code={examples.lookup} />

The output is `2.5`, then `None`, then `0`, then `True False`, then `2`. The check
`3.0 in prices` is `False` although `3.0` is a value in the dictionary: `in` only asks about keys.

A key that is not there is an error when you use square brackets. `prices["coffee"]` stops with
`KeyError: 'coffee'`. A <DocLink doc="KeyError" /> names the missing key. Use `get`, or check with
`in` first, when the key may be missing.

## Changing a dictionary

A dictionary is mutable, like a list, so it is changed in place:

- `stock["tea"] = 4` sets the value under a key. If the key exists, its value is **replaced**. If
  it does not, a **new entry** is added at the end.
- `del stock["cake"]` removes an entry, and `stock.pop("cake")` removes it and gives the value
  back, as `pop` does for a list. Both stop with a `KeyError` when the key is missing.

Two more rules. A key appears **once**: assigning to a key again replaces its value, and a
dictionary written with the same key twice keeps only the last value. And a dictionary keeps its
entries in the order they were **first added**.

<PythonPanel code={examples.remove} />

`pop("cake")` returns `2`, so the first line prints `2 {'tea': 5}`. In `colors`, `"red"` is written
twice. The dictionary keeps one `red` entry, at the place where `red` came first, with the later
value: `{'red': 3, 'blue': 2}`, and `len(colors)` is `2`.

## One dictionary, two names

Press → or **Play**. The dictionary is drawn as **one** object, and each entry shows a key and
its value.

<StepPlayer spec={specs.stock} trace={traces.traces.stock} />

Watch these steps:

- After `stock = {...}` there is one dictionary with two entries, `'tea'` and `'cake'`.
- `shop = stock` gives that same dictionary a second name. Like with lists, assignment does not
  copy: there is still one dictionary, with two arrows pointing at it.
- `stock["tea"] = count - 1` changes the value under `'tea'` from `5` to `4`. The entry stays in
  its place, only its value is new.
- `shop["scone"] = 7` adds a new entry, `'scone'`, at the end. It was made through `shop`, and
  `print(stock)` shows it: `{'tea': 4, 'cake': 2, 'scone': 7}`.
- `del stock["cake"]` removes the `'cake'` entry, and `shop` no longer has it either, so
  `shop.get("cake")` is `None` and the output line reads `None 4`.

To get an independent dictionary, ask for one: `stock.copy()` builds a new dictionary with the
same entries, as it does for a list.

<Predict code={examples.predict} output={"{'soup': 6, 'salad': 6, 'pasta': 8}\n3\n"}>

A menu starts with two entries. Three lines then change it. Which entries does `menu` hold at the
end, in which order, and what does `len(menu)` give?

</Predict>

<TryThis>

- Click **Edit code**, replace `shop = stock` with `shop = stock.copy()` and step through again.
  How many dictionaries are there, and what does the first `print` show?
- Add `print(stock["cake"])` as a last line. The run stops with
  `KeyError: 'cake'`, because that entry was deleted.

</TryThis>

## Two lists into one dictionary

Data often comes as two lists that belong together: the names in one, the prices in the other, in
the same order. The built-in function <DocLink doc="zip" /> walks through both at once, like a zip
fastener, and hands out **pairs**: the first item of each list, then the second, and so on. The
pairs are tuples, so a `for` loop takes them apart with two names.

<PythonPanel code={examples.zipped} />

The loop prints `soup 6`, `salad 6` and `pasta 8`. Then <DocLink doc="dict" /> builds a dictionary
from the same pairs: the first part of each pair becomes the key, the second its value. The last line
is `{'soup': 6, 'salad': 6, 'pasta': 8}`.

<TryThis>

- Add a fourth dish, `"cake"`, to `dishes` but no fourth price. `zip` stops at the end of the
  shorter list, so the cake is left out without any message.
- Now write `zip(dishes, prices, strict=True)` in the loop. With lists of different lengths it stops
  with `ValueError: zip() argument 2 is shorter than argument 1`.

</TryThis>

## Common mistakes

- **Looking up a missing key with square brackets.** `prices["coffee"]` gives
  `KeyError: 'coffee'`. Use `prices.get("coffee")` when a missing key is normal.
- **Expecting `in` to search the values.** `"2.5" in prices` and `2.5 in prices` are both
  `False`: only keys count.
- **Using a list as a key.** `{[1, 2]: "x"}` stops with
  `TypeError: cannot use 'list' as a dict key (unhashable type: 'list')`. That is a
  type error, <DocLink doc="TypeError" />: a key has to be **hashable**
  (see <DocLink doc="glossary:hashable" />). For now that means an object that cannot be changed, such
  as a number or a piece of text. A list can change, so Python refuses it. Values have no such
  limit: a list is fine as a value.
- **Deleting a key twice.** `del stock["cake"]` and `stock.pop("cake")` both stop with
  `KeyError: 'cake'` when the key is already gone. `stock.pop("cake", 0)` takes a default and
  does not stop.
- **Thinking `b = a` copies.** It gives one dictionary two names, so a change through either shows
  in both. Use `a.copy()`.

**Takeaway:** A dictionary stores values under unique, unchangeable keys: `d[key]` reads,
`d[key] = value` replaces or adds, `del` and `pop` remove, `get(key, default)` reads without
failing, and `in` and `len` work on the keys. A missing key in `d[key]` is a `KeyError`, and a
dictionary shared by two names changes for both. `dict(zip(keys, values))` builds one from two lists.
