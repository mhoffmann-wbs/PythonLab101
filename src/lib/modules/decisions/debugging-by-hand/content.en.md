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

Some mistakes stop the program with an error message: those are easy, because Python tells you the
line. Harder are **bugs** where the program runs fine and gives the wrong answer. Nothing points at the
problem, so you have to find it yourself. This is **debugging**, and the method is always the same:
work out what the program does, step by step, and find the first place where that differs from what you
wanted.

## The shop that charges too much

A shop promises: orders of 50 or more ship free, smaller ones cost 5. This program should do that.
Run it:

<PythonPanel code={examples.shipping} />

It prints `Shipping: 5`, but the order is exactly 50, so it should be `Shipping: 0`. The program has
no error, so Python can't help. Time to follow it.

## Tracing by hand

Take a sheet of paper. Write one row for each line that runs, and one column for each variable. Fill in
the values after the line has run. For this program:

```text
line  runs                      total  shipping
1     total = 30 + 20           50     -
2     is 50 > 50 ?  False       50     -
5     shipping = 5              50     5
6     print("Shipping:", ...)   50     5
```

Line 2 is where the surprise is: `50 > 50` is `False`, so the `if` block is skipped and the `else` block
sets 5. The step-through does exactly this table for you; the ▶ skips line 3.

<StepPlayer spec={specs.shipping} trace={traces.traces.shipping} />

Compare your table with the player: the same lines, the same values. A hand-made table is worth it
even so: it makes you say what each line does, not what you hope it does. If the player and your
table disagree, you have found a misunderstanding of Python, and that is worth knowing too.

## Looking inside with print

When the program is long, or when you can't use the step-through, ask the program itself. Add a
`print` that shows the values you are unsure about, right before the line you doubt:

<PythonPanel code={examples.debug} />

The extra line prints `debug: total is 50 and the test is False`. Now it is plain: the test `total >
50` is `False` for 50. The fix is the boundary: "50 or more" is `>=`. Change `>` to `>=` and the
result is `Shipping: 0`. Afterwards, delete the debug line again.

<Predict code={examples.predict} output={'10 5\n'}>

Trace it by hand first, with a column for `a` and one for `b`. What does the program print?

</Predict>

<TryThis>

- Change `total > 50` to `total >= 50` in the shop program and run it.
- Test the **boundaries**, not just one value: set `total` to `49`, `50` and `51` for the fixed and
  for the buggy version. Only 50 behaves differently. That is why this bug hides so well: most values
  work.

</TryThis>

## Common mistakes

- **Guessing instead of looking.** Changing a `>` here and a number there until it works leaves you
  not knowing why. Find the line where the values differ from your table first, then change that line.
- **Testing a single value.** A comparison is wrong only at its boundary, so check just below, on and
  just above it.
- **Leaving the debug prints in.** Remove them when you are done, or the program's output gets
  cluttered.

**Takeaway:** For a bug without an error message, trace the program by hand with a table of the
variables per line, or let `print` show the values, and look for the first line where reality differs
from your plan. Check the boundaries of every comparison.
