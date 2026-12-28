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

A cashier is asked to split a bill among zero people. The cashier does not invent an answer; they
stop and say that this cannot be done. Python behaves the same way. When it cannot carry out an
operation, it does not guess: it creates an **exception**, an object that describes what went
wrong, and the normal flow of the program stops. An exception has a **type** (its name, such as
`ZeroDivisionError`) and a **message** (a sentence with details, such as `division by zero`).
The type and the message are the last line of the traceback you already know how to read. The
built-in exceptions are listed in <DocLink doc="exceptions" />.

Exceptions are normal. Input can be wrong, a file can be missing, a list can be empty. Every
programmer writes programs that meet such cases, and an exception is how Python reports one.
When we say an exception is **raised**, we mean it has been created and Python is looking for
something that deals with it. The next module, `try` and `except`, shows how
to deal with exceptions yourself. Here you see what happens when nothing does.

## An exception travels up the call stack

Remember the call stack from functions: each running function has a frame, and a frame is
removed when its function returns. An exception also ends a function, but without a return value.
Python stops the function where the exception was raised, removes its frame, and passes the
exception to the **caller**, the line that called the function. That line fails as well, so the
caller is stopped too, and the exception moves on to the caller's caller. This repeats until
something handles the exception or the top of the program is reached. Then the whole program
ends and Python prints the traceback.

Here `report` calls `average`, and `average` divides by the number of scores. The list is empty,
so the division is by zero. Press → or **Play** and watch the frames.

<StepPlayer spec={specs.average} trace={traces.traces.average} />

Watch these steps:

- `report(scores)` and then `average(values)` put two frames on the stack, one above the other.
  Both `values` names point to the same empty list. `print("Scores:", values)` has already
  printed `Scores: []`.
- `total = sum(values)` works: the sum of an empty list is `0`.
- `total / len(values)` is `0 / 0`, which has no answer. Line 3 raises
  `ZeroDivisionError: division by zero`. The `return` never happens, so `average` gives back
  nothing.
- The `average` frame is removed, and the exception is now in `report`, at the line that called
  `average` (line 8). That line cannot finish, so `print("Average:", ...)` never prints
  anything and `print("Report done")` never runs.
- The `report` frame is removed too, and the exception is at the top level, at `report(scores)`.
  Nothing handles it, so the program stops and `print("The end")` never runs. The only output
  is `Scores: []`.

The traceback lists the same three levels, outermost first, and the last line is the exception:

```text
Traceback (most recent call last):
  File "main.py", line 13, in <module>
    report(scores)
  File "main.py", line 8, in report
    print("Average:", average(values))
  File "main.py", line 3, in average
    return total / len(values)
ZeroDivisionError: division by zero
```

(The real traceback also has `~~~^^^` marker lines under the code lines; they are left out here.)
Each `File` line is one frame, with the line it was at. The first entry is the top of the program
and the last entry is where the exception was raised: the route Python took on the way down.
The exception then travelled back along the same route, from the bottom entry to the top.

<PythonPanel code={examples.average} />

<Predict code={examples.predict} output={'start\n2.0\n'}>

`half(0)` divides by zero. Which lines of output appear before the program stops?

</Predict>

<TryThis>

- In the panel above, change `scores = []` to `scores = [4, 5]` and run it again. No exception
  is raised, all four lines print, and the average is `4.5`.
- In the step-through, click **Edit code** and make the same change. The stack still grows to two
  function frames, but then both shrink one by one with a `return`, as usual.

</TryThis>

## Common kinds of exceptions

You will meet a handful of types again and again. Each one tells you what kind of problem it is:

| Type                                | Meaning                                              | Example         |
| ----------------------------------- | ---------------------------------------------------- | --------------- |
| <DocLink doc="ValueError" />        | the type is right, but the value does not make sense | `int("abc")`    |
| <DocLink doc="TypeError" />         | a value has the wrong type for the operation         | `"5" + 5`       |
| <DocLink doc="ZeroDivisionError" /> | dividing by zero                                     | `1 / 0`         |
| <DocLink doc="IndexError" />        | a position is outside a list or text                 | `[1, 2, 3][5]`  |
| <DocLink doc="KeyError" />          | a key is not in a dictionary                         | `{"a": 1}["b"]` |
| <DocLink doc="NameError" />         | a name has no value yet                              | `print(total)`  |

The last lines Python prints for them are `ValueError: invalid literal for int() with base 10:
'abc'`, `TypeError: can only concatenate str (not "int") to str`, `ZeroDivisionError: division by
zero`, `IndexError: list index out of range`, `KeyError: 'b'` and `NameError: name 'total' is not
defined`. The type tells you which kind of problem it is, the message gives the details.

## Common mistakes

- **Taking an exception as a sign of a bad programmer.** Exceptions are Python's normal way of
  reporting a problem. Good programs meet them too, and decide what to do about them.
- **Looking only at the line where the exception was raised.** The last entry of the traceback
  is where it happened, but the cause is often in the data that came from further up. Here the
  division is correct; the empty list is the real problem. Read all entries.
- **Expecting the lines after the failing call to run.** Once an exception is raised, the rest of
  every function on the route is skipped, and so is the rest of the program. Output printed
  earlier stays: `Scores: []` was shown.
- **Expecting a partial result.** `print("Average:", average(values))` printed nothing, not even
  `Average:`, because Python needs the value of `average(values)` before it can print the line.

**Takeaway:** an exception is raised when Python cannot carry out an operation. It has a type and
a message, it ends the function where it happens, and then it passes to the caller, again and
again, until something handles it or it reaches the top and the program stops with a traceback.
Exceptions are normal; the next module shows how to handle them.
