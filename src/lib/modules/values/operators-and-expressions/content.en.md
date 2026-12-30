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

Python is a calculator that remembers. A piece of code that works out to a value, such as `7 * 6`
or `price + 1`, is an **expression**. The symbols that combine values, `*` and `+` here, are
**operators**, and the values they work on are their **operands**. Python works an expression out
and the result is a new value.

## The arithmetic operators

| Operator | Meaning                   | Example  | Result |
| -------- | ------------------------- | -------- | ------ |
| `+`      | add                       | `7 + 2`  | `9`    |
| `-`      | subtract                  | `7 - 2`  | `5`    |
| `*`      | multiply                  | `7 * 2`  | `14`   |
| `/`      | divide                    | `7 / 2`  | `3.5`  |
| `//`     | divide and round down     | `7 // 2` | `3`    |
| `%`      | remainder of the division | `7 % 2`  | `1`    |
| `**`     | power                     | `7 ** 2` | `49`   |

The reference describes them under <DocLink doc="reference:arithmetic" /> and the numeric types
under <DocLink doc="types:numeric" />. Two details are worth knowing:

- `/` **always** gives a `float`, even when the division comes out even: `8 / 2` is `4.0`.
- `//` and `%` belong together. `//` is the whole number of times a number fits in another, `%` is
  what is left over. Share seventeen cookies among five people: each person gets `17 // 5`, which is `3`, and
  `17 % 5`, which is `2`, stay in the jar. Run it:

<PythonPanel code={examples.share} />

`3.4`, `3`, `2` and `289`. With `int` operands, `+`, `-`, `*`, `//` and `%` give an `int`, and so does `**` with an exponent of `0` or more (`2 ** -1` is `0.5`). The
remainder is also how you test whether a number is even: `n % 2` is `0` for even numbers, `1` for odd
ones.

With negative numbers, `//` rounds **down**, towards the smaller number, not towards zero:
`-7 // 2` is `-4`, not `-3`. `%` follows along, so that `-7 % 2` is `1`.

## Which operator goes first

`2 + 3 * 4` is `14`, not `20`: as in maths, `*` binds tighter than `+`. This ranking is called
**precedence**. From strongest to weakest:

1. `**`
2. unary `-` (the minus in front of one number, as in `-2`)
3. `*`, `/`, `//`, `%`
4. `+`, `-`

Operators of the same rank work from left to right: `10 - 4 - 3` is `3`. **Parentheses** override
everything: `(2 + 3) * 4` is `20`. Use them whenever the order isn't obvious at a glance.

Two things surprise people. `**` binds tighter than the minus in front of it, so `-2 ** 2` means
`-(2 ** 2)`, which is `-4`; to square minus two, write `(-2) ** 2`, which is `4`. And `**` is the
one operator that works from right to left: `2 ** 3 ** 2` is `2 ** (3 ** 2)`, which is `512`, not
`64`. All ranks are listed under <DocLink doc="reference:precedence" />.

<Predict code={examples.predict} output={'14\n20\n-4\n'}>

The three lines use the rules above. What does each print?

</Predict>

## Changing a variable: +=

Programs often update a value: add to a total, count one more. `total = total + 5` does that, and
Python has a shorter way to write it, an **augmented assignment**: `total += 5`. There is one for
each arithmetic operator: `-=`, `*=`, `/=`, `//=`, `%=`, `**=`. They are described
under <DocLink doc="reference:augmented-assignment" />.

`total += 5` is not a new kind of change; it is the same rebinding as in the module on variables.
Python works out `total + 5`, and the name `total` moves to the result. Watch it:

<StepPlayer spec={specs.total} trace={traces.traces.total} />

Every line works out a new number and moves `total` to it: `0`, then `5`, then `8`, then `16`. The
old objects aren't changed; nothing points to them any more, so they vanish from the picture.

<TryThis>

- Change the numbers in the panel: with `people = 4` the cookies divide with `4` each and `1`
  left over.
- Add `print(8 / 2)`. The result is `4.0`, not `4`.
- Add `print(-7 // 2)` and `print(-7 % 2)`. They print `-4` and `1`.
- In the step-through, press **Edit code**, change `total *= 2` to `total **= 2` and step through
  it. What is `total` at the end?

</TryThis>

## Ready-made helpers for numbers

Some calculations come up so often that Python has a **built-in function** for them: a function
that is there from the start, like `print`. You call each one with the numbers in parentheses, and
the call works out to a value, just like an expression.

| Call                | Result   | What it does                            |
| ------------------- | -------- | --------------------------------------- |
| `round(3.14159, 2)` | `3.14`   | rounds to 2 digits after the point      |
| `round(3.7)`        | `4`      | rounds to the nearest whole number      |
| `abs(-7)`           | `7`      | gives the distance from zero (no minus) |
| `min(4, 9, 2)`      | `2`      | picks the smallest of several numbers   |
| `max(4, 9, 2)`      | `9`      | picks the largest of several numbers    |
| `divmod(17, 5)`     | `(3, 2)` | gives `17 // 5` and `17 % 5` at once    |

The docs describe them under <DocLink doc="round" />, <DocLink doc="abs" />, <DocLink doc="min" />, <DocLink doc="max" />
and <DocLink doc="divmod" />. Run them:

<PythonPanel code={examples.helpers} />

`round(price, 2)` gives `23.46`, a `float`; without the second number, `round(price)` gives the
whole number `23`, an `int`. `abs(3 - 10)` is `7`: how far apart two numbers are, whichever is
larger. `divmod(17, 5)` hands back both results of the cookie division as a pair, `(3, 2)`; the
chapter on collections calls such a pair a tuple.

One rule of `round` surprises: a number exactly halfway between two whole numbers goes to the
**even** one. `round(2.5)` is `2`, `round(3.5)` is `4`. That way, rounding up and rounding down
balance out over many numbers.

<Predict code={examples.predictRound} output={'8 8\n2.5 -3\n'}>

Two lines, four results. What do they print?

</Predict>

## Text can calculate, too

`+` and `*` also work on strings. `+` joins two strings, and `*` with a whole number repeats one:
`"ab" + "cd"` is `"abcd"` and `"ab" * 3` is `"ababab"`. Other operators don't make sense for text:
`"ab" - "a"` is an error.

## Common mistakes

- **Expecting `0.1 + 0.2` to be `0.3`.** It prints `0.30000000000000004`. A computer stores floats in
  binary, and `0.1` has no exact binary form, just like one third has no exact decimal form. The tiny
  error is normal in every programming language. Don't expect a calculation with floats to hit a
  decimal number exactly. To show such a result, round it: `round(0.1 + 0.2, 2)` is `0.3`.
- **Expecting `/` to give a whole number.** `10 / 5` is `2.0`. Use `//` when you want a whole number
  of times.
- **Dividing by zero.** `1 / 0` stops with `ZeroDivisionError: division by zero`; so do `//` and `%`.
- **Expecting `round` to show trailing zeros.** `round(5.0, 2)` is `5.0`, not `5.00`: a number
  keeps no zeros at the end. To print a price with two digits, format it as text, as the chapter
  on text shows.
- **Mixing text and numbers.** `"ab" * 3` repeats, but `"3" + 4` stops with
  `TypeError: can only concatenate str (not "int") to str`. Convert the text first: `int("3") + 4`.

**Takeaway:** an expression is worked out into a value. `/` always gives a float; `//` and `%` give
the whole part and the remainder. `**` comes first, then `*`, `/`, `//`, `%`, then `+`, `-`;
parentheses override this. `x += 1` is `x = x + 1`: the name moves to a new value. `round`, `abs`,
`min`, `max` and `divmod` are built-in functions for everyday calculations.
