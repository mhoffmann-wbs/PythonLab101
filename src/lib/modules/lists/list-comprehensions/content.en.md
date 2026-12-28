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

A very common job: take a list and make a new list from it, with every item changed or only some of
the items kept. You can do it with a loop and `append`. Python has a shorter way to write the same
thing, the **list comprehension**. It is described in <DocLink doc="tutorial:list-comprehensions" />.

## The loop you already know

Say you have four prices and want each one with a tax of 50 % added (a made-up rate, to keep the
numbers easy). The loop starts with an empty list, goes through the prices and appends one new value
per round:

<PythonPanel code={examples.loop} />

It prints `[30.0, 7.5, 18.0, 12.0]`. The same list, written as a comprehension:

<PythonPanel code={examples.comprehension} />

The output is the same, and `prices` itself is not changed. Read the line from left to right,
like a sentence: `price * 1.5` **for** `price` **in** `prices`, so "`price * 1.5` for every `price` in
`prices`". The brackets `[ ]` say that the results are collected into a new list. The three parts
are the same as in the loop: the `for` part is the loop line, and the part before it is what the
loop appends.

## Keeping only some items

A comprehension can end with `if` and a condition. An item that fails the condition is left out. Here
is the same job twice, once as a loop and once as a comprehension: keep the prices under 10.

<PythonPanel code={examples.loopFiltered} />

<PythonPanel code={examples.filtered} />

Both print `[5, 8]`. In the loop, `append` sits inside the `if`; in the comprehension the `if` is
the last part. Here is the loop version in memory. Press → or **Play**.

<StepPlayer spec={specs.loop} trace={traces.traces.loop} />

Watch these steps:

- `cheap = []` makes a new empty list. It grows only at the `append` line, and only in rounds where
  the `if` is true: after `5` and after `8`.
- `price` takes the next item in each round. It is still `8` after the loop, because a loop leaves its
  variable behind.
- Rounds with `20` and `12` skip the `append`: the step goes from the `if` straight back to the `for`.

Now the comprehension, step by step:

<StepPlayer spec={specs.comprehension} trace={traces.traces.comprehension} />

Here the step stays on line 2 for five steps and `cheap` does not exist yet. Then, in one step, it
points to the finished list `[5, 8]`. The step-through shows no `price` at all, and the list is not
visible while it is being built; the comprehension does the loop inside that one line. The result in
memory is the same.

<Predict code={examples.predict} output={"[40, 24]\n"}>

This comprehension has both parts: an expression that changes each item, and a filter. Which
prices pass the filter, and what does the program print?

</Predict>

<TryThis>

- In the filtered comprehension, change `price < 10` to `price >= 10`. The output is `[20, 12]`.
- In the first comprehension, change `price * 1.5` to `price * 2`. Which list do you expect?
- Write the loop version of your changed comprehension and compare the two outputs.

</TryThis>

## When to keep the loop

A comprehension is for **building a list**: one expression per item, maybe a filter. A loop is the
better choice when the body does something else:

<PythonPanel code={examples.printing} />

This prints `Price: 20`, `Price: 5`, `Price: 12` and `Price: 8`. There is nothing to collect, so no
list is needed. Also keep the loop when the body has several statements or needs more than one
condition and some thought: a long comprehension is harder to read than the loop it replaces.

## Common mistakes

- **A comprehension only for its side effect.** `result = [print(p) for p in prices]` does print every
  price, but it also builds the list `[None, None, None, None]`, because `print` returns `None`. If
  you do not need the list, use a loop.
- **Expecting the loop variable afterwards.** After a comprehension, `price` does not exist: using it
  gives `NameError: name 'price' is not defined. Did you mean: 'prices'?`. After a loop, as the step-through showed, it does.
- **Cramming too much in.** If you have to read a comprehension three times, write the loop. The
  loop is not worse; it is only longer.
- **Forgetting the brackets.** The `[ ]` are what makes the result a list.

**Takeaway:** `[expr for x in items]` is the short form of "start with an empty list, loop and append
`expr`". Add `if condition` at the end to keep only some items. Read it left to right, and use a loop
when the body does something other than building a list.
