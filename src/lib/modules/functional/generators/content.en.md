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

A list holds all its values at once. Sometimes you only need them one after another, or there are so
many (or endlessly many) that a list would be too big. A **generator** is an object that makes its
values **on demand**: it computes the next one only when you ask for it. It is a kind of iterator,
the one-item-at-a-time object from the module on `map` and `filter` (see <DocLink doc="glossary:generator" />).

You make a generator with a function that contains the keyword `yield`. Such a function is a
**generator function**. Calling it runs **none** of its lines. It only returns a generator object.
`next(g)` (<DocLink doc="next" />) then runs the body up to the next `yield`, hands out the value
after it and **pauses** right there, with all its local names kept. The next `next(g)` continues
right after that `yield` (<DocLink doc="reference:yield" />, <DocLink doc="tutorial:generators" />).

## Step by step through memory

Press → or **Play** and watch the generator `g` and the frame of `countdown`.

<StepPlayer spec={specs.countdown} trace={traces.traces.countdown} />

Watch these steps:

- `g = countdown(3)` runs no line of `countdown`. `g` now points to a **new generator** and there
  is no `countdown` frame yet. In the memory view the generator shows **not started**.
- The first `next(g)` makes the frame appear: `countdown` starts running, `n` is `3`. At `yield n`
  the generator hands out `3` and pauses. The frame goes away, but the generator now shows
  **paused** and still holds its local `n` with the value `3`. The `print` shows `3`.
- The second `next(g)` brings the **same** frame back: `countdown` resumes where it paused, runs
  `n -= 1`, goes around the loop and yields `2`.
- The `for` loop calls `next` for you and continues where the generator paused: it gets `1`. Then
  the loop in `countdown` ends, the body ends, and the generator shows **finished**. The `for`
  stops quietly. The output is `3`, `2`, `1`.

## When the values run out

When the body ends, the generator has no more values. Asking again with `next` raises a
`StopIteration` error (<DocLink doc="StopIteration" />). `next(g, default)` returns your default
instead. A generator is also **used up after one pass**, like `map`: a second loop or `list(g)`
finds nothing.

<PythonPanel code={examples.finished} />

The output is `2`, `1`, `done` and `[]`; the last `next(g)` ends with the error
`StopIteration`. The `for` loop handles that for you, which is why a loop ends without any error.

## Endless on purpose

Because values are made only when asked, a generator can describe a sequence that never ends. The
loop below stops itself with `break`, and `islice` from <DocLink doc="lib:itertools" /> takes just
the first few values (<DocLink doc="itertools.islice" />).

<PythonPanel code={examples.endless} />

The output is `id-1`, `id-2`, `id-3` and then `['id-1', 'id-2']`. A list of all ids could never be
built, but the generator only ever makes the ids that are asked for. Each call of `ids()` starts a
fresh generator.

## Generator expressions

A **generator expression** looks like a list comprehension with round brackets: `(n * n for n in
nums)` (<DocLink doc="reference:generator-expressions" />). It makes a generator instead of a list,
so no list of squares is held in memory. Inside a call the extra brackets can go: `sum(n * n for n
in nums)`.

<PythonPanel code={examples.expression} />

The output is `1`, `29`, `30` and `0`. The first `next` takes `1`; `sum` then adds up the rest
(`4 + 9 + 16 = 29`) and uses the generator up, so the last `sum(squares)` finds nothing and gives
`0`. The expression in the call makes its own, fresh generator and gives `30`. Use a list when you
need the values more than once; use a generator expression when you pass them on once, as
to <DocLink doc="sum" />.

<Predict code={examples.predict} output={'made\nstart\na\n'}>

Calling `letters()` runs no line of the body. What does this print, and in which order?

</Predict>

<TryThis>

- Add a second `print(next(g))` at the end of the Predict code. It prints `middle` and then `b`.
- In the `countdown` example, call `countdown(0)` and run `list(...)` on it. You get `[]`: the loop
  never runs and nothing is yielded.

</TryThis>

## Common mistakes

- **Expecting the body to run at the call.** `g = countdown(3)` runs nothing; the code runs when
  `next` or a loop asks for a value.
- **Using a generator twice.** After one pass it is empty. Make a new one by calling the generator
  function again, or keep the values in a list.
- **Using `return` instead of `yield` to hand out several values.** A `return` ends the function
  at once; `yield` hands out a value and pauses.
- **Printing a generator.** `print(g)` shows something like `&lt;generator object countdown at 0x…&gt;`, not the values. Loop over it or use `list(g)`.

**Takeaway:** A function with `yield` returns a generator that runs only when asked: `next` runs it
to the next `yield`, which hands out a value and pauses it with its locals kept. It is used up
after one pass, so it can describe long or endless sequences without building a list.
