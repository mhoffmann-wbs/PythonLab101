<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Sometimes you don't know how many arguments a call will bring: `print` takes any number of values.
Two special parameters let your own functions do the same.

- A parameter with one star, `*items`, collects all **extra positional arguments** into a
  **tuple**: an ordered, unchangeable group of values.
- A parameter with two stars, `**options`, collects all **extra keyword arguments** into a **dict**:
  a collection of `name: value` pairs.

<PythonPanel code={examples.order} />

The first call prints `Ana ('tea', 'cake') {'table': 4, 'paid': True}`: `"Ana"` matches `customer`,
the two further values land in the tuple `items`, and the keywords `table` and `paid` land in the
dict `options`. With no extras, as in `order("Ana")`, you get an empty tuple and an empty dict:
`Ana () {}`.

The same stars work the other way round in a **call**: `*picked` **unpacks** a list into separate
positional arguments, and `**extras` unpacks a dict into keyword arguments. So the last call is the
same as `order("Ben", "soup", "bread", table=2)` and prints `Ben ('soup', 'bread') {'table': 2}`.
The details are in <DocLink doc="tutorial:arbitrary-args" />
and <DocLink doc="tutorial:unpacking-args" />.

<Predict code={examples.predict} output={'2 1\n'}>

`count` receives `1`, `2` and `x=3`. What do the lengths of `args` and `kwargs` print?

</Predict>

<TryThis>

- Add `order("Cy", "pie", "tea", "milk")` and count the items in the output.
- Call `order(table=1)`. Which parameter is missing?

</TryThis>

## Common mistakes

- **Thinking the names matter.** `args` and `kwargs` are only a habit; the stars do the work.
- **Forgetting that the collected values are a tuple or a dict.** You read them like any tuple or
  dict, you don't call them.
- **Missing the required parameter.** `order()` stops with
  `TypeError: order() missing 1 required positional argument: 'customer'`.

**Takeaway:** `*name` in a `def` collects extra positional arguments into a tuple, `**name` extra
keyword arguments into a dict. In a call, `*` unpacks a sequence and `**` a dict into arguments.
