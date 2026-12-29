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

A function is an object, so a `def` can sit **inside** another function. Such a **nested
function** can read the names of the function around it (<DocLink doc="glossary:nested-scope" />),
and the outer function can `return` it like any other value. That raises a question: the outer
call ends and its frame is gone, so where do the outer names live now?

## Step by step through memory

`make_counter` makes a variable `count`, defines `step` inside, and returns `step`. Press → or
**Play**.

<StepPlayer spec={specs.counter} trace={traces.traces.counter} />

Watch these steps:

- During the call of `make_counter`, `def step` makes a function object. Because `step` uses
  `count`, Python does not leave `count` only in the frame: it puts it in a **cell**, a small box
  that holds the value. The function keeps a reference to that cell. In the picture the cell is
  listed under the function, in the part called **closure**.
- After `return step`, the frame of `make_counter` is gone, but `tick` points to the function, and
  the function still points to the cell with `0`. A function together with the cells it keeps is a
  **closure** (the kept variable is a <DocLink doc="glossary:closure-variable" />).
- The first `tick()` runs `count += 1`. The cell now holds `1`, and it stays `1` after the call.
  The second call makes it `2`. The output is `1` and then `2`.

## nonlocal: assigning to an outer name

`nonlocal count` says: `count` is the one in the enclosing function, not a new local
(<DocLink doc="reference:nonlocal" />). It works like `global` from the module on scope, but one
level out. Without it, `count += 1` assigns, so `count` is local to `step` and has no value yet:

<PythonPanel code={examples.nolocal} />

This ends with
`UnboundLocalError: cannot access local variable 'count' where it is not associated with a value`
(<DocLink doc="UnboundLocalError" />). Reading an outer name needs no `nonlocal`; only assigning
does.

## A factory with a parameter

Every call of the outer function makes **new** cells, so each returned function has its own. Here
`factor` is a parameter, which lives in a cell too:

<PythonPanel code={examples.multiplier} />

`double` keeps `factor = 2` and `triple` keeps `factor = 3`, so the output is `10 15`.

<Predict code={examples.predict} output={'3 1\n'}>

`a` and `b` come from two separate calls of `make_counter`. `a` is called three times in total.
What does the last line print?

</Predict>

<TryThis>

- In the first example, add `half = make_multiplier(0.5)` and `print(half(9))` at the end. It
  prints `4.5`.
- Add `nonlocal` to the broken counter and call `tick()` twice. The second call returns `2`.

</TryThis>

## Common mistakes

- **Writing `return step()` instead of `return step`.** With the parentheses the inner function
  runs right away and you return its result. Without them you return the function itself.
- **Forgetting `nonlocal`.** Assigning to the outer name gives the `UnboundLocalError` above.
- **Making functions in a loop.** A closure keeps the **variable**, not its value at that time.
  After the loop, `i` is `2` for all of them, so `[lambda: i for i in range(3)]` called one by one
  gives `[2, 2, 2]`. A default value is stored when the function is made, so
  `lambda i=i: i` gives `[0, 1, 2]`.

**Takeaway:** A function defined inside another keeps the outer variables it uses in cells, so it
can use them after the outer call has ended; each call of the outer function makes new cells, and
`nonlocal` is needed to assign to them.
