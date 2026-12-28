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

Each call has its own frame, and each frame has its own names. The part of a program where a name
can be used is its **scope**. A name made by assignment inside a function is **local**: it belongs
to the frame of that call and is gone when the call ends. A name made outside every function is
**global**; it lives in the **Global** box. See <DocLink doc="tutorial:scopes" /> for the full
picture.

## Step by step through memory

Here the global box and the frame of `double` both get a name `total`. Press → or **Play**.

<StepPlayer spec={specs.shadow} trace={traces.traces.shadow} />

Watch these steps:

- `total = 10` makes a global `total`.
- Inside the call, `total = number * 2` assigns, so Python makes a **new local** `total` in the
  frame `double`. It has the value `8`. The global `total` is a different name in a different box
  and keeps `10`.
- After the return, the frame and its `total` are gone. The last `print` shows `8 10`: the local
  name did **hide** the global one for as long as the call ran, and changed nothing outside.

## Reading a global

Reading is different from assigning: if a function only **uses** a name it has no local version of,
Python looks in the Global box.

<PythonPanel code={examples.rate} />

The output is `60.0`: `with_tax` reads the global `tax_rate`. This is fine for values that don't
change, but passing what a function needs as a parameter makes it easier to understand and test.

<Predict code={examples.predict} output={'5\n'}>

`change` assigns `count = 99`. What does the last line print?

</Predict>

## Assigning to a global: UnboundLocalError

If a function **assigns** to a name anywhere in its body, that name is local in the **whole**
function, even in lines above the assignment. So `visits = visits + 1` tries to read a local
`visits` that has no value yet. Run it:

<PythonPanel code={examples.counter} />

The error ends with
`UnboundLocalError: cannot access local variable 'visits' where it is not associated with a value`.
The statement `global visits` as the first line of the function says: this name is the global one.
Then the assignment changes the Global box (<DocLink doc="reference:global" />). Prefer a parameter
and `return` where you can: `visits = visit(visits)` shows in the code what changes.

<TryThis>

- Add `global visits` as the first line inside `visit()` and run it. It prints `1`.
- Rewrite `visit` as `def visit(count): return count + 1` and call `visits = visit(visits)`.

</TryThis>

## Common mistakes

- **Assigning to a global without `global`.** Python makes a new local and the global stays as it
  was, as in the step-through.
- **Reading and assigning the same name.** This gives the `UnboundLocalError` above.
- **Using a local name outside.** After a call, `x` made inside the function is gone:
  `NameError: name 'x' is not defined`.

**Takeaway:** A name assigned in a function is local to that call's frame and hides a global of the
same name. Reading a global works; assigning it needs `global`, but parameters and `return` are the
clearer way.
