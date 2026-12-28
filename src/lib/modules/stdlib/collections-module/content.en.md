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

You have already counted with a dictionary: `counts[x] = counts.get(x, 0) + 1`. Counting, grouping
and bundling a few values into a record come up so often that Python ships ready-made versions of
them. They live in the module <DocLink doc="lib:collections" />, and you fetch each one with
`from collections import ...`, as in the last module. This module shows three of them: `Counter`,
`defaultdict` and `namedtuple`.

## Counting: Counter

A **`Counter`** is a dictionary that counts. You hand it a list (or any collection of things), and
it gives back a dictionary with each thing as a key and the number of times it appeared as the
value. See <DocLink doc="collections.Counter" />.

<PythonPanel code={examples.count} />

The hand-written loop and `Counter(words)` hold the same counts. The loop prints a plain
dictionary, in the order the words first appeared:
`{'the': 3, 'cat': 1, 'and': 2, 'dog': 1, 'bird': 1}`. A `Counter` prints its name around the
dictionary and puts the **biggest count first**:
`Counter({'the': 3, 'and': 2, 'cat': 1, 'dog': 1, 'bird': 1})`.

- `tally.most_common(2)` is a **method** that gives the two biggest counts as a list of
  `(key, count)` pairs: `[('the', 3), ('and', 2)]`. Without a number it gives all of them.
- `tally["fish"]` is `0` for a word that was never counted. A plain dictionary would stop with a
  `KeyError` here. Looking up does not add anything: the last `print` still shows the same five
  entries.

A `Counter` is a dictionary, so everything from the dictionary modules works on it: `tally["the"]`,
`len(tally)`, `for word in tally:`, `"cat" in tally`.

## Step through: the loop and the Counter

Press → or **Play**. Both ways of counting run on the same three words, one after the other.

<StepPlayer spec={specs.words} trace={traces.traces.words} />

Watch these steps:

- `from collections import Counter` makes the name `Counter` point at a ready-made type. The memory
  view draws it as `class Counter(dict)`: a `Counter` is a kind of dictionary.
- The loop starts with an empty dictionary `counts`. Its entries appear one at a time: `'tea': 1`,
  then `'cake': 1`, then the second `'tea'` raises the count to `'tea': 2`. The first `print` shows
  `{'tea': 2, 'cake': 1}`.
- `tally = Counter(words)` creates a **second** object, headed `Counter`, drawn like a dictionary,
  with the same two entries. It was filled in one call, without a loop of your own. It prints as
  `Counter({'tea': 2, 'cake': 1})`.
- `tally["milk"]` is `0`, and the object still has two entries afterwards.

## Counter in a few more situations

<PythonPanel code={examples.more} />

- A piece of text is a collection of letters, so `Counter("banana")` counts letters:
  `Counter({'a': 3, 'n': 2, 'b': 1})`.
- When counts are **tied**, `most_common()` keeps the order in which the keys first appeared. In
  `["a", "b", "b", "a", "c"]` both `"a"` and `"b"` appear twice and `"a"` came first, so the result is
  `[('a', 2), ('b', 2), ('c', 1)]`. Start the list with `"b"` and `('b', 2)` comes first instead.
- Two counters can be added, which adds the counts per key:
  `Counter({'b': 2, 'a': 1, 'c': 1})`.

<Predict code={examples.predict} output={"[('red', 3)]\n1 0\n"}>

Six votes are counted. What does `most_common(1)` give, and what do the counts of `"green"` and of
`"pink"` (nobody voted for it) look like?

</Predict>

## Grouping: defaultdict

Counting needs a start value of `0` for a new key. **Grouping** needs an empty list. Write
`groups[letter].append(name)` with a plain dictionary and it stops with a `KeyError` for each new
letter, so you would first check `if letter not in groups`. A **`defaultdict`** does that check
for you. You give it a function that makes the starting value, and it uses it whenever a missing
key is looked up: `defaultdict(list)` starts every new key with an empty list (`list()` makes an
empty one). See <DocLink doc="collections.defaultdict" />.

<PythonPanel code={examples.group} />

Names are grouped by their first letter without a single `in` check. The first `print` shows
`defaultdict(<class 'list'>, {'A': ['Ana', 'Alex'], 'B': ['Ben', 'Bea'], 'C': ['Cleo']})`. The
`<class 'list'>` is the function that makes the starting value. Then comes a catch: even **reading**
`groups["Z"]` creates the entry. It gives `[]`, and `len(groups)` is `4` afterwards, not `3`. Use
`"Z" in groups` to ask without creating.

## A record with named fields: namedtuple

A tuple holds a point as `(2, 3)`, but nothing says which number is the `x` and which the `y`.
**`namedtuple`** builds a tuple that gives its places names. You call it once with a name and the
list of field names, and you get a new kind of value to create records from. Details are in <DocLink doc="collections.namedtuple" />.

<PythonPanel code={examples.record} />

`Point = namedtuple("Point", ["x", "y"])` gives you `Point`, and `Point(2, 3)` makes one record. It
prints with its field names, `Point(x=2, y=3)`. You read a field by name (`p.x`) or by position
(`p[1]`), and unpacking works as for any tuple. It **is** a tuple, so `len(p)` is `2` and `3 in p` is
`True`, and like any tuple it cannot be changed: `p.x = 5` stops with
`AttributeError: can't set attribute`.

<TryThis>

- In the first panel, change `most_common(2)` to `most_common(1)` and run
  again. The list holds only the pair `('the', 3)`.
- In the last panel add `p.x = 5` as the last line and run. It stops with
  `AttributeError: can't set attribute`, see <DocLink doc="AttributeError" />.
- In the grouping panel add `"Zoe"` at the end of `names` and run. The new key `'Z'` appears at
  the end of the output, with `['Zoe']`.

</TryThis>

## Common mistakes

- **Forgetting the import.** Using `Counter` before `from collections import Counter` stops with
  `NameError: name 'Counter' is not defined`.
- **Calling the list yourself.** `defaultdict(list())` stops with
  `TypeError: first argument must be callable or None`: hand over `list`, not `list()`. The
  `defaultdict` calls it itself, once per new key.
- **Reading a key of a `defaultdict` to check it.** Reading creates the entry. Use `in`.
- **Expecting `Counter` to stop on a missing key.** It gives `0`, which hides a misspelled key.
- **Changing a field of a namedtuple.** Make a new record instead: `p = Point(5, p.y)`.
- **Too few values, or a field that does not exist.** `Point(1)` stops with
  `TypeError: Point.__new__() missing 1 required positional argument: 'y'`, and `p.z` with
  `AttributeError: 'Point' object has no attribute 'z'`.

**Takeaway:** `Counter(things)` counts in one call (`most_common(n)`, a missing key is `0`),
`defaultdict(list)` creates an empty list for each new key, so grouping needs no `in` check, and
`namedtuple` makes a tuple whose places have names. All three come from the `collections` module.
