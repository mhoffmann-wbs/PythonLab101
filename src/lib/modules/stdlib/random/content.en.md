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

A raffle needs a winner nobody can predict, and a board game needs dice. Python has the tools for
both in the **random** module, part of the standard library (see <DocLink doc="lib:index" />). Like
any module, it has to be imported first: `import random`. Then each tool is written
`random.name(...)`. The module is described in <DocLink doc="lib:random" />.

## The five everyday tools

- `random.random()` gives a decimal number from `0.0` up to, but not including, `1.0`.
- `random.randint(a, b)` gives a whole number from `a` to `b`, and **both ends are included**:
  `random.randint(1, 6)` can give a `1` and can give a `6`, like a die. See <DocLink doc="random.randint" />.
- `random.choice(items)` picks one item from a list (or any sequence). See <DocLink doc="random.choice" />.
- `random.sample(items, k)` picks `k` different items: nothing is picked twice, and the list itself
  stays as it is.
- `random.shuffle(items)` puts a list in a new random order, **in place**: it changes the list you
  give it and returns `None`.

## Random, but repeatable

The numbers are not truly random. Python computes them with a formula that starts from a number
called the **seed**, and the results only look random: they are **pseudo-random**. Without any
instruction, Python picks a different seed on every run (so a program that only rolls dice gives
different rolls each time you start it). With `random.seed(7)` you choose the seed yourself, see <DocLink doc="random.seed" />, and from then on the sequence of numbers is always the same.

<PythonPanel code={examples.basics} />

After `random.seed(7)` the three dice show `3 2 4`, then comes `random.random()` with
`0.6509344730398537`, then `choice` picks `Ana` and `sample` gives `['Ana', 'Ben']`. Run it again and
you get exactly the same lines. A different seed gives a different sequence.

Why is that useful? When you test a program, you want to know what the correct output is. With a
seed, a program that "rolls dice" does the same rolls every run, so you can check its output against
what you expect, and a mistake you found shows up again until you fix it. Take the seed line out
when the program is finished, and it is unpredictable again. The seed restarts the sequence:

<PythonPanel code={examples.repeat} />

Both lines print `3 2 4`, because the second `random.seed(7)` starts the same sequence from the
beginning.

## Shuffling a list in place

A raffle: four names go in, one winner comes out. The step-through seeds the module, shuffles the
list and then picks. Press → or **Play**.

<StepPlayer spec={specs.raffle} trace={traces.traces.raffle} />

Watch these steps:

- `import random` adds the module `random` to the memory, as an object you reach through the name
  `random`.
- `queue = names` gives the one list a second name, as you know from lists.
- `random.shuffle(names)` does not build a new list. It reorders the **same** list: `names` and
  `queue` still point at it, and now both show `['Dev', 'Ben', 'Ana', 'Cleo']`.
- `result` is `None`, because `shuffle` returns nothing, and `print(result)` writes `None`. The
  work was done to the list, not handed back as a value.
- `random.choice(queue)` picks one name from the shuffled list: `Dev`. Because the seed is fixed,
  the pick is the same every run.

<Predict code={examples.predict} output={"True\n6 6\n"}>

You can't know which numbers come out, but you can still predict both lines. The first compares
two numbers drawn right after the same seed. The second draws six lottery numbers from `1` to `49`
with `sample` (`range(1, 50)` stands for those numbers) and prints how many there are and how many
different ones (`set` drops repeats). What do the two lines print?

</Predict>

<TryThis>

- Click **Edit code** in the step-through, change `random.seed(7)` to `random.seed(8)` and step
  through again. The shuffled list is now `['Ana', 'Cleo', 'Dev', 'Ben']` and the winner is
  `Cleo`.
- Add `print(random.sample(names, 5))` as a last line. There are only four names, so the run stops with
  `ValueError: Sample larger than population or is negative`.

</TryThis>

## Common mistakes

- **Assigning the result of `shuffle`.** `names = random.shuffle(names)` shuffles the list and then
  replaces the name `names` with `None`, so the list is lost. Call `random.shuffle(names)` on its
  own line and keep using `names`. The same goes for list methods that change a list in place, such as
  `sort()`.
- **Expecting `randint` to stop before `b`.** Unlike `range`, `random.randint(1, 6)` includes the
  `6`. And the first number must not be larger than the second: `random.randint(5, 1)` stops with
  `ValueError: empty range in randint(5, 1)`.
- **Choosing from nothing.** `random.choice([])` stops with
  `IndexError: Cannot choose from an empty sequence`, an <DocLink doc="IndexError" />, because
  there is nothing to pick. This happens when a list has been emptied before the pick.
- **Sampling more than there is.** `random.sample(names, 5)` from four names stops with a <DocLink doc="ValueError" />, as the Try this above shows.
- **Using `random` for secrets.** Its numbers can be reproduced from the seed, so they are not safe
  for passwords or security tokens. Python has the `secrets` module for those.

**Takeaway:** `import random`, then `randint(a, b)` (both ends included), `random()`, `choice`,
`sample` (no repeats) and `shuffle` (in place, returns `None`). The numbers are pseudo-random, and
`random.seed(n)` makes the sequence the same on every run, which makes a program that uses them
testable.
