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

A **dictionary** stores pairs of a key and a value, and you often want to go through all of them:
print every score, add up every price, or count how often each word appears. Counting is the job
a dictionary does best, so it comes first. Loops are in chapter 3; this module combines them
with dictionaries.

## Counting with a dictionary

Five people voted for their favourite fruit. The loop below builds a dictionary `counts` with one
key per fruit and, as the value, how many votes it got. The key line is
`counts[vote] = counts.get(vote, 0) + 1`. The method `get(key, default)` looks a key up like
`counts[key]`, but when the key is missing it gives you the default instead of stopping with an
error. So a fruit seen for the first time gets `0 + 1`, and a fruit seen before gets its old
count plus 1. Press → or **Play** and watch the dictionary grow.

<StepPlayer spec={specs.counting} trace={traces.traces.counting} />

Watch these steps:

- `counts = {}` makes an empty dictionary. Nothing is in it yet.
- With `vote` being `"apple"` the first time, the dictionary gets its first entry, `'apple': 1`.
- `"banana"` is new, so a second entry appears. The entries stay in the order they were added.
- The second `"apple"` does not add an entry: `counts.get("apple", 0)` is `1`, and the assignment
  writes `2` over the old value of the **same** key.
- `"cherry"` adds a third entry, the last `"apple"` raises its count to `3`, and `print` shows
  `{'apple': 3, 'banana': 1, 'cherry': 1}`.

The same count can be written with a check first. `vote in counts` asks whether the key exists
(see <DocLink doc="reference:membership" />), and the two branches do what `get` did in one line:

<PythonPanel code={examples.ifelse} />

Both versions print the same dictionary. The `get` form is shorter, and you will see it a lot.

<TryThis>

- Click **Edit code** and change the first line to `votes = "banana"`. A string is looped over
  letter by letter, so `counts` now counts letters and ends as `{'b': 1, 'a': 3, 'n': 2}`.
- Change `counts.get(vote, 0) + 1` into `counts[vote] + 1`. The first vote stops the program with
  `KeyError: 'apple'`, because `counts` has no `"apple"` yet. That is what `get` avoids.

</TryThis>

## Keys, values and items

A `for` loop over a dictionary gives you its **keys**, one at a time, in the order they were
added. Two methods give the other views: `values()` goes over the values and `items()` over the
pairs. Each pair arrives as two names at once, as in `for name, score in scores.items()`. This
way of splitting a pair in two is called unpacking, and the module on tuples explains it. The
views are described in <DocLink doc="types:dict-views" />. To go through the keys in alphabetical
order, loop over `sorted(scores)`, which builds a sorted list of the keys
(<DocLink doc="sorted" />) and leaves the dictionary alone.

<PythonPanel code={examples.loops} />

The four loops print `Cleo`, `Ana`, `Ben` (the keys, in the order of the dictionary); then `82`,
`90`, `75` (the values); then `Cleo 82`, `Ana 90`, `Ben 75` (the pairs); and finally `Ana`, `Ben`,
`Cleo` (the keys, sorted).

<Predict code={examples.predict} output={"8\nfig\n"}>

Which two things does this program print? Think about what the first loop adds up and what the
second loop looks for.

</Predict>

## Building a dictionary in a loop

You do not have to write every pair by hand. Start with `{}` and add one key per round with
`d[key] = value`, as the counting loop did:

<PythonPanel code={examples.build} />

This prints `{1: 1, 2: 4, 3: 9}`: the keys are the numbers from `range(1, 4)` and each value is
the square of its key. Assigning to a key that exists replaces its value, and assigning to a new
key adds an entry. More about both is in <DocLink doc="tutorial:dictionaries" />, and the
looping techniques are collected in <DocLink doc="tutorial:looping" />.

## Common mistakes

- **Expecting a loop to give pairs.** `for x in scores` gives only the keys. Use
  `scores.items()` for pairs and `scores.values()` for values.
- **Reading a missing key in a counter.** `counts[vote] + 1` fails with a `KeyError` the first
  time a key shows up. Use `counts.get(vote, 0) + 1`, or check `vote in counts` first.
- **Changing the size of a dictionary while looping over it.** Adding or removing entries in
  `for key in d` stops with `RuntimeError: dictionary changed size during iteration`. Loop over
  a copy of the keys instead. `list(prices)` is a list of the keys, so the loop below can remove
  entries with `del prices[item]` safely. It keeps only `{'tea': 3}`:

<PythonPanel code={examples.fix} />

- **One counter variable per thing.** One dictionary with a key per thing replaces one
  variable per thing, and it also handles things you did not expect.

**Takeaway:** `for key in d` loops over the keys in insertion order, `d.values()` over the values
and `d.items()` over the pairs (`for k, v in d.items()`). `sorted(d)` gives the keys in order.
Count with `counts[x] = counts.get(x, 0) + 1`. Do not add or remove entries while looping over
the dictionary itself: loop over `list(d)` instead.
