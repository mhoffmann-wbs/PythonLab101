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

So far, every line of your programs ran once. A **loop** runs the same lines again and again, so you
don't have to write them again and again. The first kind of loop is the **while loop**: it repeats
as long as a condition is true, for example `while savings < 100:`.

After `while` comes a **condition**, an expression that is `True` or `False`, such as a comparison.
The line ends with a colon, and the lines indented below it are the **body** of the loop. Python
works like this:

1. Check the condition.
2. If it is `True`, run the whole body once, then go back to step 1.
3. If it is `False`, skip the body and continue with the first line after the loop.

One run through the body is a **round** (programmers also say **iteration**). Python checks the
condition _before_ every round, so a loop whose condition is `False` from the start never runs its
body at all. The Python reference describes the statement here: <DocLink doc="reference:while" />.

## Step by step through memory

Say you save by doubling an amount every month, starting with 10, until you have at least 100. The
program keeps two names: `savings` and `months`, the **counter** that counts the rounds. Press → and
watch the ▶ arrow next to the code.

<StepPlayer spec={specs.savings} trace={traces.traces.savings} />

Watch what repeats:

- After the last line of the body, the ▶ doesn't go on to the next line of the program. It jumps back
  up to the `while` line, and the condition is checked again with the new value of `savings`.
- In every round, `savings` and `months` are rebound, as before: each name moves to a
  new value. The loop itself has no memory of its own; the rounds are linked only through the names.
- After four rounds, `savings` points to `160`. The check `160 < 100` is `False`, so the ▶ jumps
  _past_ the body to the last line, which prints once.

<Predict code={examples.predict} output={'3\n2\n1\nGo!\n'}>

The counter `n` counts down. How many times does the body run, and what does the program print?

</Predict>

## A loop in a program

Here is the same program in the panel. The loop prints one line per round, and the last `print`
after the loop runs once.

<PythonPanel code={examples.savings} />

The output has four `Month` lines, from `Month 1 -> 20` to `Month 4 -> 160`, and then
`Reached 160 after 4 months`.

<TryThis>

- Change the start to `savings = 200` and run again. The condition is `False` at once, so the body
  never runs, and the program prints only `Reached 200 after 0 months`.
- Change `100` to `1000`. It takes 7 months to reach `1280`.
- In the step-through above, press **Edit code**, change `savings * 2` to `savings * 3` and press
  **Step through**. How many rounds are left?

</TryThis>

## Common mistakes

- **The condition never becomes false.** If nothing in the body changes what the condition looks at,
  the loop is **endless**. In the panel below, `count` stays `1`, so `count < 3` stays `True` for
  ever. Press **Run in browser**: after 5 seconds the panel stops the program and shows that it ran too long.
  The fix is a line in the body that moves the counter, such as `count = count + 1`.
- **Off by one.** `n >= 0` instead of `n > 0` in the countdown above runs one round more and also
  prints `0`. When the loop runs one round too many or too few, look at `<` against `<=` first.

<PythonPanel code={examples.endless} />

**Takeaway:** `while condition:` checks the condition before every round and runs the indented body as
long as it is `True`. Change something in the body, usually a counter, so the condition can become
`False`; otherwise the loop never ends.
