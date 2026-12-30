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

A function becomes useful once it can receive something to work with and hand a result back. In
`def area(width, height):`, the names `width` and `height` are **parameters**: names that the
function body can use, whose values are filled in on every call. The values you pass in the call,
`area(4, 5)`, are the **arguments**. The statement `return` ends the function and hands a value
back to the place of the call; this value is the **return value**.
See <DocLink doc="reference:return" /> for the details. The two terms are also in the
glossary: <DocLink doc="glossary:parameter" /> and <DocLink doc="glossary:argument" />.

## Step by step through memory

Every call needs a place to keep its own names: the parameters and everything the function assigns.
Python makes a new box for it, a **frame**, next to the **Global** box. The step-through below shows
the frame of `area` appearing for the call and disappearing again. Press → or **Play**.

<StepPlayer spec={specs.area} trace={traces.traces.area} />

Watch these steps:

- `def` lets the name `area` point to a function object, as an assignment does for a value. Nothing
  of the body has run yet, and there is no frame for `area`.
- The call `area(4, 5)` creates the frame `area`. The parameters `width` and `height` are names in
  it, pointing to the arguments `4` and `5`. The first line of the body runs inside this frame.
- `return result` ends the call. The step shows the return value `20` and the frame still there;
  the very next step it is gone, together with `width`, `height` and `result`. The value `20`
  lives on: it is put where the call stood, so `room = area(4, 5)` lets `room` point to `20`.

The names of a frame exist only while the call runs. After it, `result` is gone, and `room` holds
what was returned.

<Predict code={examples.predict} output={'HI\nNone\n'}>

`shout` prints its word in capitals but has no `return`. What does the second `print` show?

</Predict>

## A function in a program

The call `area(4, 5)` is an expression with a value, so you can use it like any value: assign it,
print it, calculate with it.

<PythonPanel code={examples.area} />

The output is `20`, then `7` (6 plus 1). Both calls of `area` run the same body with different
arguments, and each one gets its own frame.

<TryThis>

- Call `area` with `(10, 3)` and print the result.
- Add a third parameter `depth` to `area` and return `width * height * depth`. What happens to the two
  existing calls?
- In the step-through above, press **Edit code**, put `print(result)` after the `return` line and
  step through. Does it run?

</TryThis>

## What a function without return gives back

`print` shows something on the screen; `return` gives a value to the program. They are different
things. A function that reaches its end without a `return` hands back the special value **None**
(<DocLink doc="None" />, "nothing here"). That is what the Predict shows: `shout("hi")` printed
`HI` on the way, and the variable `result` holds `None`. If you want to use the result of a
function later, `return` it.

`return` also **ends the function right there**: lines after it in the same call don't run. That
makes it handy for an early exit:

<PythonPanel code={examples.early} />

For `-4`, the first `return` ends the call and the last line of the function never runs; for `7`
the `if` doesn't apply and the last `return` gives the answer. The output is `negative`, then
`not negative`.

## Several return values

A function sometimes has two results: the lowest and the highest temperature, or the hours and the
minutes. Write both after `return`, separated by a comma: `return low, high`. The comma makes a
**tuple**, as in the module on tuples, so the function still returns **one** object, a tuple with
two items. The call line unpacks it into two names:

<StepPlayer spec={specs.spread} trace={traces.traces.spread} />

- In the frame of `spread`, `low` points to `9` and `high` to `17`.
- The return step shows the return value: one tuple object, `(9, 17)`.
- The next step, the frame is gone and so is the tuple. `coldest, warmest = spread(temps)` unpacked
  it: `coldest` is `9`, `warmest` is `17`. The output is `9 17`.

The built-in function <DocLink doc="divmod" /> works the same way. It returns the whole part and the
remainder of a division as a tuple, and you unpack it right away:

<PythonPanel code={examples.divmod} />

`135` minutes are `2 h 15 min`; printed without unpacking, the tuple shows as `(2, 15)`.

## Common mistakes

- **Printing instead of returning.** A function that only `print`s can't pass its result on:
  `total = shout("hi") + 1` fails because `shout` returned `None`. Use `return` and let the caller
  decide what to print.
- **Using the tuple as one number.** With `result = spread(temps)`, `result` is the whole tuple
  `(9, 17)`, and `result + 1` stops with
  `TypeError: can only concatenate tuple (not "int") to tuple`. Unpack it into as many names as
  there are values.
- **Forgetting that `return` ends the function.** Lines after it never run.
- **Using a function's local names outside.** `result` in `area` exists only during the call;
  `print(result)` after the call is a `NameError`. Take the value from the return instead. More
  about this in <DocLink doc="tutorial:scopes" />.

**Takeaway:** Parameters are the names a function receives; arguments are the values in the call.
Each call gets its own frame, which disappears when the call is over. `return` ends the function and
hands a value back; without it, a function returns `None`. `return a, b` returns one tuple, which
`x, y = f()` unpacks.
