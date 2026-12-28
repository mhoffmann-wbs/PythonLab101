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

A list can hold any values, and a list is a value too. So a list can hold other lists. That is how
you store a **grid**: rows of seats in a cinema, a tic-tac-toe board, a weekly timetable. The outer
list is the whole grid, each item of it is one row, and each row is a list of cells.

## A grid and its cells

<PythonPanel code={examples.seats} />

`seats` has two rows with three seats each. To reach one cell you index twice, as in <DocLink doc="reference:subscriptions" />: `seats[1]` is the second row (counting starts at 0), and
`seats[1][0]` is the first item of that row. The first `print` shows `taken`. The assignment
`seats[0][2] = "taken"` changes one cell, so `print(seats[0])` shows
`['free', 'taken', 'taken']`.

To visit every cell, put a loop inside a loop. The outer `for` takes one row at a time, the inner
`for` takes the seats of that row one at a time, and the counter goes up for each `"taken"`. The
last line prints `4 of 6 seats taken`. The lists themselves are described in <DocLink doc="types:list" /> and <DocLink doc="tutorial:more-on-lists" />.

## The trap: three slots, one row

<Predict code={examples.predict} output={"[[1, 0, 0], [1, 0, 0], [1, 0, 0]]\n"}>

`[0] * 3` makes the list `[0, 0, 0]`, and `* 3` repeats a list three times. So this builds a board
of three rows with three zeros each. Then one cell, the first of the first row, is set to `1`.
What does `print(board)` show?

</Predict>

All three rows changed. `[0] * 3` is made once, and the outer `* 3` does not copy that row: it
puts **the same row** into three slots. The step-through shows it. Press → or **Play**.

<StepPlayer spec={specs.trap} trace={traces.traces.trap} />

Watch these steps:

- After the first line, `board` points to one list with three slots. All three arrows go to the
  **same** row object, the one holding `0, 0, 0`. There are only two lists in memory, not four.
- `board[0][0] = 1` first looks up `board[0]`, which is that row, and then changes its first item.
  It does not matter which slot you went through: every slot leads to the same row, so the change
  shows in all three.

The numbers are fine, because a number can't change in place. The trouble is a changeable
(**mutable**) list repeated by `*`: you get several references to one object, the same effect as
two names for one list.

## The fix: make each row on its own

Build the rows one at a time, so that every round of the loop makes a new list. The loop variable
is called `_`, a usual name for a value the loop body doesn't use: here you only need three rounds.

<StepPlayer spec={specs.fixed} trace={traces.traces.fixed} />

Watch these steps:

- `row = [0] * 3` runs in every round and makes a **new** list. The name `row` moves to it, and
  `board.append(row)` adds a slot that points to it.
- After the loop, `board` has three slots with three different arrows. The name `row` still points
  to the last row, but that is just one more name for it.
- `board[0][0] = 1` changes only the first row.

<PythonPanel code={examples.fixed} />

The output is `[[1, 0, 0], [0, 0, 0], [0, 0, 0]]`. A shorter way to build the rows, a list
comprehension, comes in a later module.

<TryThis>

- In the first step-through, press **Edit code** and write `board[2][1] = 5` instead. Which rows
  show the 5?
- Change the first line to `board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]` and step through again. Now
  every row is its own list.

</TryThis>

## Copying a grid

`grid.copy()` makes a new **outer** list, but its slots point to the same rows. This is a
**shallow copy**:

<PythonPanel code={examples.copied} />

The first `print` shows `[[99, 2], [3, 4]]`: changing `copied[0][0]` went through the shared first
row and changed `grid` too. The second shows `[[99, 2], [3, 4], [5, 6]]`: the `append` only
changed the copy's outer list, so the new row `[5, 6]` is only there.

To copy the rows as well, use `copy.deepcopy` from the <DocLink doc="lib:copy" /> module, which
copies lists inside lists, all the way down:

<PythonPanel code={examples.deep} />

The output is `[[1, 2], [3, 4]]` and `[[99, 2], [3, 4]]`: now `grid` keeps its values.

## Common mistakes

- **`[[0] * 3] * 3`.** All rows are one list, as above. Make each row inside a loop.
- **An index that is too large.** With two rows, `seats[2][0]` stops with
  `IndexError: list index out of range`, and so does `seats[0][3]`, as there are only three
  seats in a row. The last valid index is one less than the length.
- **One pair of brackets for both indices.** `grid[row][col]` takes the row first, then the column,
  each in its own brackets. `seats[0, 1]` does not work
  and stops with `TypeError: list indices must be integers or slices, not tuple`; write
  `seats[0][1]`.

**Takeaway:** A list of lists is a grid: `grid[row][col]` reaches a cell, and a loop in a loop
visits all cells. `[row] * 3` repeats a reference, not the row, so build each row on its own. A
shallow copy such as `grid.copy()` shares the rows; `copy.deepcopy` copies them too.
