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

A coffee stand asks for the number of cups. Someone types `abc`, someone else types `15`, someone
types nothing at all. A program that only works when everybody types the right thing is not
finished. Writing a program that **survives bad input** (**defensive** programming) comes down to
two habits. Check what comes **from outside** (a person, a file) and react in a friendly way. And
check what you **assume yourself**, so that a mistake in your own code stops the program right
where it happens, with a clear message, and not three steps later with a confusing one. Stopping
early with a clear message is called **failing early**.

## Asking until the answer is valid

You already know how to catch an error with `try` and `except`
(<DocLink doc="tutorial:handling-exceptions" />). Put it inside a loop and the program keeps asking
until the answer is good. Two things can be wrong with an answer: it is not a number at all (`int`
stops with a <DocLink doc="ValueError" />, which `except` catches), or it is a number outside the
allowed range (no error, so you check it with `if`).

<PythonPanel code={examples.order} />

`while True:` repeats forever, until `break` leaves the loop. The loop body does this:

- `input` gives text, and `int(text)` tries to make a number of it.
- If that fails, `except ValueError:` prints a hint, and <DocLink doc="reference:continue" /> jumps
  straight back to the question. The two lines below are skipped.
- If it works, `1 <= cups <= 10` checks the range. A good number runs `break`. A number outside the
  range prints a different hint, and the loop asks again.

The panel asks for the answer in a box. Type `abc`, then `15`, then `3`: you see the two hints, and
after the third answer the program prints `Ordering 3 cups.`.

## Watching the loop run twice

The step-through feeds the program two answers: `abc` first, then `3`. Press → or **Play**.

<StepPlayer spec={specs.order} trace={traces.traces.order} />

Watch these steps:

- After `text = input(...)` the name `text` points at the text `'abc'`. It is always text, even when
  you type digits.
- `cups = int(text)` fails. The step-through shows the error at that line, and the name `cups` does
  not exist: nothing was assigned.
- The `except ValueError:` line runs, `print` writes the hint, and `continue` sends the program
  back to the first line of the loop. The name `text` still points at `'abc'`, because the next
  `input` has not run yet.
- The second round reads `'3'`. This time `int` works, and `cups` points at `3`.
- The range check passes, `break` leaves the loop, and `Ordering 3 cups.` is the last output line.

## A function that answers "no" instead of crashing

A loop is one way to deal with bad input. In a function, another way is often cleaner: give back a
value that means "this is not valid", and let the caller decide. The usual value for "nothing" is
`None`.

<PythonPanel code={examples.parse} />

`parse_quantity` first removes spaces around the text with <DocLink doc="str.strip" />, then
asks <DocLink doc="str.isdigit" /> whether only digits are left, then checks the range. Whenever
the data is bad, it returns `None`. The caller checks `result is None` (`is`, not `==`, is the
usual way to ask for `None`) and has two clear cases. The output is
`'4' becomes 4`, then `'ten' is not a valid quantity`, then `'12' is not a valid quantity`.

This function **looks before it leaps**: it checks first, and only then calls `int`. The loop above
did the opposite and **asked forgiveness**: it tried `int` and handled the `ValueError`. Both styles
are normal, and Python has names for them: <DocLink doc="glossary:lbyl" /> for the first and
the term <DocLink doc="glossary:eafp" /> for the second. The try-first style is safer here, because it
covers every text that `int` refuses, without you listing them all.

<Predict code={examples.predict} output={"5\n7\nNone\nNone\nNone\n"}>

This is the same `parse_quantity`, now called with five answers. What does each of the five lines
print? One answer has spaces around it, and one has a decimal point.

</Predict>

## `assert`: checking your own assumptions

Input from outside can be wrong, and you must expect it. But sometimes a value is wrong because
**your own code** has a bug, and you want to find out at once. For that there is `assert`
(<DocLink doc="reference:assert" />):

`assert condition, "message"`

If the condition is true, nothing happens. If it is false, the program stops with an error
of the kind <DocLink doc="AssertionError" />, which carries your message.

<PythonPanel code={examples.assertion} />

The first call prints `3.0`. The second call stops, and the last line of the traceback is
`AssertionError: average needs at least one price`. It names the problem and points to the line of
the `assert`. Without it, the same call would get as far as the division and stop there with
`ZeroDivisionError: division by zero`, which says nothing about the real cause: nobody should call
`average` with an empty list.

An `assert` states "this must be true here, otherwise my program is wrong". It is not for input
from a person. There is a technical reason: Python can be started with the option `-O`
(`python -O program.py`), and then every `assert` line is **skipped**. The same program, run that
way, prints `3.0` and then stops at the division with `ZeroDivisionError: division by zero`. So
the rule is:

- Input from outside (a person, a file): check it with `if` or `try`, always.
- Your own assumptions, such as "this list is never empty at this point": `assert` is the right
  tool, and the program must also be correct when the assert is removed.

<TryThis>

- In the order panel, type `0`, then `4`. The program asks again after the `0` and orders 4 cups.
  Then change `1 <= cups <= 10` to `0 <= cups <= 10`, run it again and type `0`: now it orders 0
  cups.
- In the `assert` panel, change `average([])` to `average([5])`. The run no longer stops and the
  second line prints `5.0`.

</TryThis>

## Common mistakes

- **Checking only one of the two things.** A loop with only `int(text)` stops at `abc`. A loop
  that only checks the range crashes on `abc` before it reaches the range check. You need both.
- **Using `isdigit` and thinking it covers numbers.** `"-2".isdigit()` and `"3.5".isdigit()` are
  both `False`, because `-` and `.` are not digits. That suits a quantity, but not every kind of
  number.
- **Using `assert` to check what a person typed.** With `python -O` the check disappears and bad
  input walks straight in. Use `if` or `try` for input.
- **An empty message.** `assert x > 0` alone gives only `AssertionError`. A message such as
  `assert x > 0, "x must be positive"` tells you what was wrong.
- **A loop that never ends.** `while True:` needs a `break` that can actually be reached. If every
  path through the loop body ends in `continue`, the program asks forever.

Chapter 13 shows how to turn a bad value into an error of your own with `raise`.

**Takeaway:** Check what comes from outside and answer bad data in a friendly way: a loop with
`try`/`except` and a range check that asks again, or a function that returns `None` for bad data.
Use `assert condition, "message"` only for your own assumptions, so that a bug stops the program
early with a clear message. Never use it for input, because `python -O` removes it.
