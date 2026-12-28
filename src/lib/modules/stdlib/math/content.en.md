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

On a map with a grid, your home sits at column 1, row 2, and the café at column 4, row 6. How far is
it in a straight line? You can walk 3 columns and 4 rows, but the straight line is shorter, and
finding its length needs a **square root**. Python has `+ - * /` and `**` built in, but it does not
put every piece of mathematics into the language itself. Those go into the **`math` module**, a
ready-made collection of functions and constants that you load with `import math`. It is described
in <DocLink doc="lib:math" />.

After `import math`, you write `math.` and then the name: `math.sqrt(16)` is the function `sqrt`
(square root) that lives in `math`, and `math.pi` is the number π, a **constant** (a value that
never changes).

## The distance between two points

The straight line between two points is the long side of a right triangle: its other two sides are
the differences in columns (`dx`) and in rows (`dy`). The length is `sqrt(dx² + dy²)`. Here that
is a small function, so you can use it for any two points:

<StepPlayer spec={specs.distance} trace={traces.traces.distance} />

Press → or **Play** and watch:

- `import math` puts one new name, `math`, into the global frame, and it points to a **module
  object** in memory. The module holds all the functions and constants.
- `home` and `cafe` are two tuples. When `distance(home, cafe)` is called, the new frame has `a` and
  `b`, and the arrows lead to the **same** two tuples. Nothing is copied.
- `dx` is `4 - 1`, which is `3`, and `dy` is `6 - 2`, which is `4`. In the last line of the function, `math.sqrt(dx**2 + dy**2)`
  looks up `sqrt` in the module that the global name `math` points to. The sum is `9 + 16 = 25`, and
  its square root is `5.0`.
- The function returns `5.0`, the name `walk` now holds it, and `print(walk)` writes `5.0`.
  Square roots always give a `float`, even when the result is a whole number.
- The last line shows a shortcut. `math.hypot(3, 4)` (from "hypotenuse", the long side) does the
  same calculation in one step and also gives `5.0`.

## Constants, powers and roots

<PythonPanel code={examples.constants} />

The first line is `3.141592653589793`, which is as many digits of π as a `float` can hold. The
second is `12.57`: the area of a circle with radius 2 is `π · r²`, and `round(…, 2)` keeps two
digits after the decimal point.

`math.pow(2, 3)` and `2**3` both calculate "2 to the power of 3", but `math.pow` always gives a
`float` (`8.0`), while `**` with two whole numbers gives a whole number (`8`). Usually `**` is all
you need. The same goes for roots: `16**0.5` is a square root too, and gives `4.0`, like
`math.sqrt(16)`. Use <DocLink doc="math.sqrt" /> because it says what you mean.

## Rounding: floor, ceil, int and round

A number with decimals can be turned into a whole number in several ways, and they differ:

- `math.floor(x)` rounds **down**, towards the smaller number.
- `math.ceil(x)` rounds **up**, towards the larger number.
- `int(x)` cuts off the decimals, so it rounds towards zero (see <DocLink doc="int" />).
- `round(x)` rounds to the **nearest** whole number (see <DocLink doc="round" />). With a second
  number, `round(x, 2)` keeps that many digits after the decimal point.

<PythonPanel code={examples.rounding} />

For `2.7` the four give `2 3 2 3`. For `-2.7` they differ in a way that surprises: `floor` goes
down to `-3`, `ceil` up to `-2`, `int` towards zero to `-2`, and `round` gives `-3`. So `int` and
`math.floor` agree for positive numbers but not for negative ones.

The last line gives `2 4 2.57`. Why is `round(2.5)` equal to `2` and not `3`? When a number is
exactly in the middle, Python rounds to the nearest **even** whole number, so that rounding up and
down balance out over many numbers. This is called **banker's rounding**: `round(2.5)` is `2`,
`round(3.5)` is `4`.

<Predict code={examples.predict} output={'-2 -1 -2 -1\n'}>

The number is `-1.5`. What do `math.floor`, `math.ceil`, `round` and `int` give, in this order?

</Predict>

## Comparing decimal numbers

<PythonPanel code={examples.floats} />

The output is `False`, then `0.30000000000000004`, then `True`. A `float` stores most decimal
numbers only approximately, because it keeps them in binary, so `0.1 + 0.2` ends up a tiny bit
away from `0.3`, and `==` asks for an exact match. <DocLink doc="math.isclose" /> asks the better
question: "are these two numbers equal, apart from a tiny difference?" Compare calculated decimal
numbers with `math.isclose`, not with `==`.

<TryThis>

- In the step-through, click **Edit code** and change `cafe = (4, 6)` to `cafe = (1, 2)`. Both
  points are now the same, so the distance is `0.0`.
- Replace the `return` line of `distance` with `return math.hypot(dx, dy)`. The output is the same,
  `5.0`, because `hypot` does the same sum.

</TryThis>

## Common mistakes

- **Forgetting `import math`.** Without it, `math.sqrt(16)` stops with
  `NameError: name 'math' is not defined. Did you forget to import 'math'?`.
- **Writing `sqrt(16)` without `math.`.** The name `sqrt` is inside the module, so Python does not
  know it: `NameError: name 'sqrt' is not defined`.
- **Asking for the root of a negative number.** `math.sqrt(-1)` stops with
  `ValueError: expected a nonnegative input, got -1.0`. A <DocLink doc="ValueError" /> means the
  type is right but the value does not fit. A real number has no square root below zero.
- **Using `int` to round.** `int(2.9)` is `2`, not `3`. Use `round` for the nearest whole number.
- **Comparing decimals with `==`.** `0.1 + 0.2 == 0.3` is `False`. Use `math.isclose`.

**Takeaway:** `import math` gives you `sqrt`, `pi`, `floor`, `ceil`, `hypot`, `isclose` and many more,
always written as `math.name`. `floor` rounds down, `ceil` up, `int` towards zero, and `round` to the
nearest number, with `.5` going to the even one. Compare calculated decimals with `math.isclose`,
never with `==`.
