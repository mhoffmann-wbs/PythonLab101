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

A comparison gives `True` or `False`. An **if statement** uses that answer to choose: it runs some
lines only when the answer is `True`. The part between `if` and the colon is the **condition**. The
lines that belong to the `if` form its **block**.

<PythonPanel code={examples.stock} />

Read the program like this: if `stock > 0` is true, print `In stock`, otherwise (`else`) print
`Sold out`. Then, in both cases, print `Thank you`. The Python tutorial introduces it
as <DocLink doc="tutorial:if" />.

## Which line runs next

In the step-through, `stock` is `0`, so the condition is `False`. Watch the ▶ marker: it leaves
line 2 and **skips** line 3. The block of the `if` is not run. It lands in the `else` block, on line 5. The `else:` line itself is never a step: it only marks where the other block starts. Press → or
**Play**.

<StepPlayer spec={specs.stock} trace={traces.traces.stock} />

Exactly one of the two blocks runs, never both and never neither. Line 6 is not part of either block,
so it runs every time. An `if` without `else` is fine too: when the condition is `False`, Python
simply carries on after the block.

## Colon and indentation

Two details make this work:

- The `if` line ends with a **colon** `:`. It says: a block follows.
- The block is **indented**: its lines start further to the right than the `if`. All lines with the
  same indentation form one block, and the block ends where the indentation ends. Python's style
  guide, PEP 8, asks for **four spaces** per level; in the panel above, the Tab key inserts them.

Other languages mark a block with braces. Python uses the indentation itself, so how you indent
changes what the program does. The rules are in <DocLink doc="reference:indentation" />.

<Predict code={examples.predict} output={'Not tea\nEnjoy\n'}>

Remember that case matters when strings are compared. What do the lines print?

</Predict>

<TryThis>

- In the first panel, change `stock = 0` to `stock = 5` and run it again. Which line is skipped now?
- Indent `print("Thank you")` by four spaces and run it. It now belongs to the `else` block, so with
  `stock = 5` the thanks disappear.

</TryThis>

## Common mistakes

Each of these stops the program before any line runs, with an error that says what is missing. Run
the panel to see the first one, and edit it to see the others.

- **A block that isn't indented.** With `print` at the same level as `if`, the block is empty. Python
  stops with `IndentationError: expected an indented block after 'if' statement on line 2` (the line
  number is the line of the `if`).
- **A missing colon.** `if stock > 0` without the colon stops with `SyntaxError: expected ':'`.
- **`=` instead of `==`.** `if stock = 0:` stops with
  `SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?`. The condition must be
  a question, so it needs `==`.

<PythonPanel code={examples.noIndent} />

**Takeaway:** `if condition:` runs its indented block only when the condition is `True`; `else:` runs
its block otherwise. Both lines end with a colon, and the indentation (four spaces) decides which lines
belong to the block.
