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

A function may call any function, including itself. This is **recursion**. It fits problems that
contain a smaller copy of themselves: the factorial of 4, written `4!`, is `4 * 3 * 2 * 1`, which
is `4` times the factorial of 3.

Every recursive function needs a **base case**: an input for which it answers directly, without a
further call. Without one it would call itself forever.

## Step by step through memory

Each call gets its own frame, and the frames pile up: the **call stack**. Press → or **Play** and
watch the stack of `factorial` frames grow and shrink.

<StepPlayer spec={specs.factorial} trace={traces.traces.factorial} />

Watch these steps:

- `factorial(4)` makes a frame with `n` pointing to `4`. It reaches `factorial(n - 1)` and has to
  wait for the answer, so a new frame with `n = 3` is added to the stack (the step-through draws it below the others). Then `n = 2`, then `n = 1`.
  Four frames with four different `n`.
- With `n = 1` the base case applies: `return 1`. This frame goes away and the answer `1` is handed
  to the frame below.
- Now each waiting frame can finish: `2 * 1` is `2`, `3 * 2` is `6`, `4 * 6` is `24`. Each return
  removes the top frame, until only Global is left. `print` shows `24`.

<Predict code={examples.predict} output={'6\n'}>

`total(n)` adds up `n + (n - 1) + … + 1`. What does `total(3)` give?

</Predict>

## Counting down

A recursive call usually changes the input towards the base case. Here `n` gets smaller by one each
time and stops at `0`.

<PythonPanel code={examples.countdown} />

The output is `3`, `2`, `1`, `Liftoff!`. Each call prints, then calls itself with `n - 1`.

<TryThis>

- Call `countdown(5)`.
- In the step-through, press **Edit code** and change `factorial(4)` to `factorial(5)`. How many
  frames are on the stack at the deepest point?

</TryThis>

## Common mistakes

- **No base case, or one that is never reached.** The frames pile up until Python gives up and
  stops with a `RecursionError` (<DocLink doc="RecursionError" />). Run it: Python shows the
  repeated line once, with a note about the repeats, and the last line says
  `RecursionError: maximum recursion depth exceeded`. The limit is about a thousand nested calls.
- **Not moving towards the base case.** `factorial(n)` calling `factorial(n)` never ends.

<PythonPanel code={examples.forever} />

Many tasks that look recursive can also be written with a loop, which is often simpler. Recursion
shines for nested data, which later chapters touch on.

**Takeaway:** A recursive function calls itself on a smaller problem and needs a base case that
returns without a further call. Each call is a frame on the call stack; it grows with every call,
shrinks with every return, and a missing base case ends in a `RecursionError`.
