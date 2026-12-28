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

A search loop ends in one of two ways: it finds what it was looking for and leaves with `break`, or
it goes through everything and finds nothing. The program should react to the second case, "not
found", too. Python has a place for exactly that: an `else` after the loop.

The rule is short: the `else` part of a `for` or `while` loop runs **when the loop finished without
`break`**. If the loop ended because its items ran out (or, for `while`, because the condition became
`False`), the `else` part runs. If `break` ended it, the `else` part is skipped. The tutorial
describes it here: <DocLink doc="tutorial:loop-else" />.

The `else` stands at the same indentation as the `for` or `while` it belongs to. It has nothing to do
with an `if`, even though it uses the same word.

## Step by step through memory

A **prime number** is a whole number greater than 1 that only 1 and itself divide without a
remainder. To test a number, search for a **divisor**: try every number from 2 up to just below it. A
divisor means "not prime", so the loop breaks; no divisor means "prime", which is the case for the
`else`.

First `9`: press → to the end.

<StepPlayer spec={specs.composite} trace={traces.traces.composite} />

At `divisor = 3`, `9 % 3` is `0`. The program prints that line and `break` leaves the loop. The `else`
part is skipped, and the program ends without printing `9 is prime`.

Now `5`, which has no divisor:

<StepPlayer spec={specs.prime} trace={traces.traces.prime} />

`divisor` takes `2`, `3` and `4`, and none of them divides `5`. After `4`, the `for` line has no number
left, and the ▶ doesn't jump past the loop but into the `else` part, which prints `5 is prime`.

<Predict code={examples.predict} output={'0\n1\n2\ndone\n'}>

This loop has no `break`. Does the `else` part run, and what does the program print?

</Predict>

## A search in a program

<PythonPanel code={examples.prime} />

`21` is divisible by `3`, so the output is `21 is divisible by 3`. The `else` part doesn't run.

A `while` loop can have an `else` too, with the same rule. The loop

`while n < 3:` with `n = n + 1` in the body and `else: print("finished with", n)`

ends because the condition becomes `False`, never through `break`, so the `else` part runs and
prints `finished with 3`.

<TryThis>

- Change `21` to `13`. No divisor is found, the loop runs out, and the program prints
  `13 is prime`.
- Try `2`. `range(2, 2)` has no numbers, so the body never runs, and the `else` part prints
  `2 is prime`. That is right: a loop with no rounds also finishes without `break`.
- Add a `break` as the first line of the loop body of the `13` version. The `else` part is skipped
  now, and the program prints nothing.

</TryThis>

## Common mistakes

- **Putting the `else` under the `if`.** An `else` aligned with the `if` is an ordinary if/else inside
  the loop and belongs to the `if`: it runs in every round where the `if` is `False`. For `21`, the
  program then prints `21 is prime` in the first round (2 doesn't divide 21), and only then
  `21 is divisible by 3`.
- **Forgetting the edge cases.** `1` is not a prime number, but `range(2, 1)` is empty, so the
  program above prints `1 is prime`. A loop only knows the numbers you give it; check such numbers
  with an `if` before the loop.
- **Reading the `else` as "otherwise, when the loop didn't run".** It runs after a loop that ran
  completely, and after one that never ran. Only `break` skips it.

**Takeaway:** the `else` of a `for` or `while` loop runs when the loop finished without `break`, so it
is the natural place for "not found". It sits at the indentation of the loop, not of the `if` inside.
