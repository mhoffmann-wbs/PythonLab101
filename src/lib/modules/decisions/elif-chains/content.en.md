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

`if` and `else` choose between two blocks. Often there are more than two cases: a grade can be A, B,
C or worse. For that, put `elif` (short for "else if") between `if` and `else`. Each `elif` has its own
condition and its own block. Together they form an **elif chain**.

<PythonPanel code={examples.grade} />

The output is `Grade: C`. Python tests the conditions from the top down. As soon as one is `True`, it
runs that block and **skips the rest of the chain**, including all conditions below. The last `else`
catches everything that no condition above matched, and it is optional.

## Following the chain

In the step-through, `score` is `74`. Watch the ▶ marker go down the chain: line 2 asks `74 >= 90`
(`False`), line 4 asks `74 >= 80` (`False`), line 6 asks `74 >= 70` (`True`). The block on line 7 sets
`grade`. Then the ▶ jumps past the `else` block to line 10.

<StepPlayer spec={specs.grade} trace={traces.traces.grade} />

Because the chain stops at the first `True`, you can leave out half of each condition. When line 6 is
reached, Python already knows that `score` is below 80, so `score >= 70` is enough: no need to write
`score >= 70 and score < 80`.

## Order matters

What happens if you put the weakest condition first?

<PythonPanel code={examples.wrongOrder} />

A score of `94` gets `Grade: C`. The first condition, `score >= 70`, is `True` for 94, so the chain
stops right there, and the `A` condition is never asked. Order the conditions from the most specific
to the most general: the highest limit first when you test `>=`, the lowest limit first when you
test `<`.

<Predict code={examples.predict} output={'big\nmedium\n'}>

These are three separate `if` statements, not one chain. What do they print?

</Predict>

Separate `if` statements each ask their own question, so more than one can run. A chain with `elif`
runs **at most one** block. Use `elif` when the cases exclude each other, and separate `if`s when
they don't.

<TryThis>

- In the first panel, try `score = 90`, then `score = 89`, then `score = 69`. Which grades do you get?
  Each boundary belongs to the upper grade, because the conditions use `>=`.
- Change both `elif` in the first panel to `if` and set `score = 95`. The grade becomes `C`: all three
  conditions are true, all three blocks run one after the other, and the last one wins.

</TryThis>

## Common mistakes

- **Conditions in the wrong order.** As above: a broad condition in front of a narrow one hides it.
  When a block never runs, check what the conditions above it already catch.
- **`if` instead of `elif`.** With separate `if`s, several blocks can run, and a later `else` belongs
  only to the last `if`.
- **A colon missing after `elif` or `else`.** Like `if`, both need the colon: `else` without it is
  `SyntaxError: expected ':'`.

**Takeaway:** In an `if`/`elif`/`else` chain, Python tests the conditions from the top down and runs
only the block of the first `True` one; the rest is skipped. Put the most specific condition first, and
use `else` for everything left.
