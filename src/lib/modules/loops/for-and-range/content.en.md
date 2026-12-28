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

A `while` loop is the right tool when you don't know how many rounds you need. Often you do know:
three laps, ten rows, one round for every letter of a word. For that, Python has the **for loop**,
which takes the items of something one by one and runs the body once for each:

`for number in range(1, 4):`

Here `range(1, 4)` produces the numbers `1`, `2`, `3`, and `number` is the **loop variable**: in each
round, Python points it to the next number. You don't write the counting yourself; there is no
condition to check and no line that changes the counter. The Python reference describes the
statement here: <DocLink doc="reference:for" />.

## range()

The function <DocLink doc="range" /> produces a row of whole numbers, and it comes in three forms:

- `range(4)` gives `0`, `1`, `2`, `3`: four numbers, counting **from 0**.
- `range(2, 6)` gives `2`, `3`, `4`, `5`: from a **start** up to a **stop**.
- `range(0, 10, 3)` gives `0`, `3`, `6`, `9`: with a third number, the **step**. A negative step
  counts down: `range(10, 0, -3)` gives `10`, `7`, `4`, `1`.

In every form the **stop is excluded**: the numbers go up to it, but never include it. That is why
`range(n)` gives exactly `n` numbers, and `range(2, 6)` gives `6 - 2 = 4` of them.
The <DocLink doc="tutorial:range" /> in the tutorial has more examples.

## Step by step through memory

The program below runs three laps and prints a line for each. Press → and watch `number`.

<StepPlayer spec={specs.laps} trace={traces.traces.laps} />

Watch what happens:

- The `for` line runs again at the start of every round. Each time it points `number` to the next
  number: `1`, then `2`, then `3`. Binding the name anew is the same rebinding as with an assignment.
- After the body, the ▶ jumps back to the `for` line. The loop doesn't check a condition; it asks
  `range` for the next number.
- When `range` has no number left, the loop ends and the ▶ goes on with the first line after it.
  `number` was not deleted: it still points to `3`, so the last `print` shows
  `Finished, last lap was 3`.

<Predict code={examples.predict} output={'2\n4\n6\n'}>

`range(2, 8, 2)` starts at 2 and goes up in steps of 2 with 8 as the stop. What does this print?

</Predict>

## Going through a text

A for loop doesn't need `range`. A text is a row of characters, and a for loop takes them one by one:
in `for letter in "cat":` the loop variable `letter` is `"c"` in the first round, then `"a"`, then
`"t"`. Three rounds, one for each character.

## A loop in a program

<PythonPanel code={examples.laps} />

The output is `Lap 1`, `Lap 2`, `Lap 3`, and then `Finished, last lap was 3`.

<TryThis>

- Change `range(1, 4)` to `range(1, 6)`. The last number printed is `5`, not `6`.
- Replace `range(1, 4)` by `"cat"`. The loop prints `Lap c`, `Lap a`, `Lap t`, and the last line is
  `Finished, last lap was t`.
- Replace it by `range(3, 0, -1)` to count down: `Lap 3`, `Lap 2`, `Lap 1`.

</TryThis>

## Common mistakes

- **Expecting the stop to be included.** `range(1, 5)` ends with `4`. For the numbers 1 to 5, write
  `range(1, 6)`; for five rounds from 0, `range(5)`.
- **Changing the loop variable inside the body.** `for i in range(3):` followed by `i = i * 10` and
  `print(i)` prints `0`, `10`, `20`. The next round points `i` to the next number of the range anyway;
  the range doesn't care what you did to `i`.
- **Using the variable after an empty loop.** `range(0)` has no numbers, so the body never runs, and
  the loop variable is never created: `print(turn)` after `for turn in range(0):` stops with
  `NameError: name 'turn' is not defined`.
- **A decimal number in `range`.** `range(2.5)` stops with
  `TypeError: 'float' object cannot be interpreted as an integer`; `range` counts in whole numbers.

**Takeaway:** `for name in something:` runs the body once for each item and points the name to the
item in every round. `range(stop)`, `range(start, stop)` and `range(start, stop, step)` give whole
numbers, and the stop is never included. After the loop, the variable keeps its last value.
