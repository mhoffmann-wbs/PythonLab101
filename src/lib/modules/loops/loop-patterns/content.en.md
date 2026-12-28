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

Most loops you will write are variations of a few shapes. Once you recognise them, a new task often
turns out to be one you have solved before.

## Three patterns with one variable each

All three go through the digits of a ticket number, one character per round, and turn each character
into a number with `int()`.

- An **accumulator** collects a result round by round. Give it a starting value before the loop
  (`total = 0`), and in every round add to it: `total = total + digit`. After the loop, `total` is the
  sum.
- A **counter** is an accumulator that adds 1, but only when something is true. `evens` starts at 0
  and grows by 1 whenever the digit is even, that is, when the remainder of dividing by 2 is 0
  (`digit % 2 == 0`).
- A **maximum** remembers the best value seen so far. `biggest` starts at 0, and a digit replaces it
  when the digit is larger: `if digit > biggest:`. For a minimum, turn the comparison around.

<PythonPanel code={examples.ticket} />

The program prints `Sum: 22 even digits: 3 biggest: 8`: the digits are 4, 8, 2, 7 and 1, the even
ones are 4, 8 and 2.

<TryThis>

- Change the ticket to `"90417"`. The sum is 21, there are 2 even digits (0 and 4) and the biggest is 9.
- Add a fourth variable, `odds`, that counts the odd digits. Together with `evens` it must add up to
  the number of digits.

</TryThis>

## A loop inside a loop

The body of a loop can contain another loop. For every round of the **outer** loop, the **inner**
loop runs all its rounds, from the start. A multiplication table is the classic case: the outer loop
goes through the rows, the inner loop through the columns of each row.

There is one new detail. `print` normally ends its line, so the next `print` starts on a new line.
The option `end=` changes what `print` writes at the end: `end=" "` writes a space, and
`end=""` writes nothing, so the next output continues on the same line. A `print()` with nothing
inside then ends the row. The options of `print` are listed under <DocLink doc="print" />.

<StepPlayer spec={specs.table} trace={traces.traces.table} />

Watch `row` and `col`:

- `row` stays `1` while `col` goes through `1`, `2`, `3`. Only when the inner loop is used up does the
  ▶ continue with `print()`, which ends the first line, and then jump to the outer `for` line.
- In the second round of the outer loop, `row` is `2`, and the inner loop starts again at `col = 1`.
  Until the inner `for` line runs, `col` still holds `3` from the round before.
- The output grows by one number per inner round, and by a line break per outer round.

<Predict code={examples.predict} output={'xxx|\nxxx|\n'}>

The outer loop runs 2 rounds, the inner loop 3. Each inner round prints `x` without a line break.
What does the program print?

</Predict>

Here is a 3 by 3 table in the panel.

<PythonPanel code={examples.table} />

The three lines are `1 2 3 `, `2 4 6 ` and `3 6 9 `. Each ends with the space that `end=" "` wrote.

<TryThis>

- Change both `range(1, 4)` to `range(1, 5)` for a 4 by 4 table.
- Remove the `print()` line. All numbers are now in one line: `1 2 3 2 4 6 3 6 9 `.
- Change `end=" "` to `end=", "` to separate the numbers with commas.

</TryThis>

## Common mistakes

- **Starting the accumulator inside the loop.** If `total = 0` stands in the body, it is reset in every
  round, and the program ends with only the last digit: the example below prints `1` instead of `22`.
  Set the starting value before the loop.
- **A starting value that is wrong for the data.** `biggest = 0` works for digits, which are never
  negative. If all numbers are negative, it stays `0`, a value that isn't in the data at all.
- **Mixing up the loops.** The inner loop is the one that runs fastest: in the table, the columns
  change in every step, the row only once per line.

<PythonPanel code={examples.resetTotal} />

**Takeaway:** an accumulator starts with a value before the loop and changes in every round; a counter
adds 1 when something is true; a maximum keeps the best value so far. In nested loops the inner loop
runs completely for every round of the outer one, and `print(..., end=" ")` continues a line instead
of ending it.
