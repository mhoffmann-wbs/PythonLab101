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

A loop normally runs until its condition is `False` or its items are used up. Sometimes you want to
step in earlier: you have found what you were looking for, or the current round isn't interesting.
Three small statements do that.

- `break` **leaves the loop** at once, in the middle of a round. The program continues with the first
  line after the loop. See <DocLink doc="reference:break" />.
- `continue` **skips the rest of the current round** and goes straight to the next one: the next item
  of a `for` loop, or the next check of the condition in a `while` loop.
  See <DocLink doc="reference:continue" />.
- `pass` does **nothing**. It is a placeholder for a place where Python needs a line but you have
  nothing to say yet. See <DocLink doc="reference:pass" />.

All three usually sit inside an `if`, since they only make sense when something has happened.

## Step by step through memory

A typical use is a **search**: go through the items, and stop as soon as you have found one. The
program below looks for the first space in a text and counts how many characters come before it.
Press → until the end.

<StepPlayer spec={specs.search} trace={traces.traces.search} />

Watch what happens at the space:

- For the first three characters, the `if` is `False`, so the ▶ goes on to `position = position + 1`
  and then back to the `for` line, which points `char` to the next character.
- For the fourth character, `char` is `" "`. The `if` is `True`, and `break` runs.
- The ▶ doesn't go back to `for`. It jumps out of the loop to the `print` line. `position` is `3`, the
  number of characters before the space, and `char` still points to `" "`: the loop variable keeps its
  value after the loop, as before.

<Predict code={examples.predict} output={'1\n2\n4\n5\n'}>

When `n` is `3`, the `continue` runs. What does this print?

</Predict>

## A search in a program

<PythonPanel code={examples.search} />

The output is `First space at position 3`.

<TryThis>

- Replace `break` by `continue`. The space is now skipped, but the loop goes on, and counts the 7
  other characters: `First space at position 7`.
- Replace `break` by `pass`. Nothing happens in that round, so the space is counted as well, and the
  program prints `First space at position 8`.
- Change the text to `"teatime"`. There is no space, the `if` is never `True`, and the loop runs to
  the end: `First space at position 7`. That answer is wrong, because there is no space at all. The
  next module shows a clean way to notice this case.

</TryThis>

## Read until done: while True

A `while` loop checks its condition **before** each round. When the program reads lines until
someone types `done`, that means one `input()` line before the loop, for the first check, and the
same line again at the end of the body, as in the module on `while` loops:

<PythonPanel code={examples.readFirst} />

With `break` you can write the `input()` line just once. `while True:` has a condition that is
always `True`, so the loop itself never stops; the `break` inside it does. Each round reads a line
first, then checks it. Step through it: someone types `4`, `7` and `done`.

<StepPlayer spec={specs.untilDone} trace={traces.traces.untilDone} />

- Each round starts with `input()`, so `line` points to the newest text: `'4'`, then `'7'`, then
  `'done'`.
- For `'4'` and `'7'`, the `if` is `False`, and `total` grows to `4`, then `11`.
- For `'done'`, `break` runs, and the ▶ jumps out of the loop to the `print` line: `Total: 11`.

Both programs print the same. Choose `while True:` with `break` when the check can only happen in the
middle of a round, after something has been read or worked out. Every `while True:` needs a `break`
it actually reaches, or it never ends.

## Common mistakes

- **Expecting `break` to leave all loops.** It leaves only the loop it is in, the innermost one. In the
  program below, `break` ends the inner loop in every round of the outer one, so it prints
  `0 0`, `1 0` and `2 0`.
- **`continue` in a `while` loop before the counter changes.** In `while n < 5:` with an
  `if n == 2: continue` before `n = n + 1`, `n` reaches `2` and never moves on: every round jumps back
  to the check without reaching the counter. The loop is endless.
- **Converting before the check.** `line = int(input(...))` turns the text into a number at once,
  so when someone types `done`, the program stops with
  `ValueError: invalid literal for int() with base 10: 'done'` before the `if` can see it. Check
  for `done` first, then convert.
- **An empty body.** Python needs at least one line after a colon. An `if` with nothing indented below
  it stops with `IndentationError: expected an indented block after 'if' statement on line 2`. Write
  `pass` there until you know what belongs in it.

<PythonPanel code={examples.nested} />

**Takeaway:** `break` leaves the innermost loop at once, `continue` skips to the next round, and `pass`
does nothing but fills a body that must not be empty. A search loop typically has `if found: break`;
`while True:` with a `break` reads input until a stop word.
