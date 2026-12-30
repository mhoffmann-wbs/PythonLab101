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

A try statement can do more than "try this, else handle that". It can also say what to do **only when
nothing went wrong**, and what to do **whatever happens**. Then you can write your own kinds of error,
so that a problem in your program has a name that says what it is. The full statement is described in
the pages <DocLink doc="reference:try" /> and <DocLink doc="tutorial:cleanup" />.

## Four blocks

```python
try:
    ...    # the code that may fail
except ValueError:
    ...    # runs if the try block raised a ValueError
else:
    ...    # runs if the try block raised nothing
finally:
    ...    # runs always
```

- `else` comes after all `except` blocks. It holds code that **needs the result of the try block** but
  that you do not want guarded: if a line in the `else` block fails, the `except` blocks above do **not**
  catch it, so you do not hide a mistake you did not expect.
- `finally` runs in every case, last. Use it for what must happen whatever the outcome, such as
  printing a closing line or putting something back.
- Both are optional. A `try` needs at least one `except` or a `finally`, and `else` needs an `except`.

## Which blocks run

Press → or **Play**. The function is called twice, first with `"4"`, then with `"x"`. Watch which of the
lines 5, 7 and 9 the ▶ visits.

<StepPlayer spec={specs.order} trace={traces.traces.order} />

Watch these steps:

- `check("4")`: line 3 works, `number` points to `4`. No exception, so the ▶ skips the `except` block and
  runs the `else` block: line 7 prints `got 4`. Then `finally` runs, line 9 prints `done with 4`, and the function returns.
- `check("x")`: line 3 raises `ValueError`. The step reads that Python skips the rest of the block and jumps to
  the `except` block, line 5 prints `not a number`. Line 7, the `else` block, is **never visited**.
- `finally` runs again: line 9 prints `done with x`. `number` was never created in this call, as you can see in the
  frame.

So the three cases are:

| Case                 | try   | except  | else    | finally |
| -------------------- | ----- | ------- | ------- | ------- |
| no error             | runs  | skipped | runs    | runs    |
| error that is caught | stops | runs    | skipped | runs    |
| error not caught     | stops | skipped | skipped | runs    |

In the last case the error goes on to the caller (and stops the program if nothing catches it), but the `finally` block runs first.

## finally runs always

<PythonPanel code={examples.uncaught} />

The `except` block names only `ValueError`, but `10 / 0` raises a <DocLink doc="ZeroDivisionError" />.
Nothing catches it, so the program stops with `ZeroDivisionError: division by zero`. Before it does, the
`finally` block prints `cleaning up`. The last line is never printed.

`finally` even runs when the function **returns** from inside the `try`. This function returns in two places, and
each time `finally` still has the last word:

<PythonPanel code={examples.divide} />

`divide(6, 3)` prints `division worked`, then the `return result` is held back while `finally` prints
`finally runs`, and only then `2.0` arrives at the `print` call. `divide(1, 0)` prints
`cannot divide by zero`, then `finally runs`, then `None`.

The most common use of `finally` is cleaning up: closing a connection, putting a file back. For files there is
a shorter way you already know, the `with` statement, which cleans up whatever happens
(<DocLink doc="reference:with" />).

## Your own exceptions

So far every error came with Python. You can make your own: write a class that **inherits** from
`Exception` (see <DocLink doc="Exception" /> and <DocLink doc="tutorial:user-exceptions" />). The body can be
just a docstring, a text in triple quotes that says what the class is for (or the line `pass`).

```python
class OutOfStockError(Exception):
    """The item is sold out."""
```

You raise it like any other error, with a message, and `except OutOfStockError as error:` catches it by its
name. Why bother, when `ValueError` exists? The name tells the reader what went wrong, and a caller can catch
exactly your kind of problem and nothing else.

Classes can inherit from each other, and the exception hierarchy is built that way. So you can make a small
tree of your own: a base class `ShopError`, and `OutOfStockError` as a kind of it. An `except ShopError`
then catches both, an `except OutOfStockError` only the narrower one, just as with `LookupError` and
`KeyError`. Inheritance itself is the subject of <DocLink doc="tutorial:inheritance" />.

<PythonPanel code={examples.shop} />

The loop sells three things. `tea` works and prints `sold tea`. `cake` has stock 0, so `sell` raises an
`OutOfStockError`, and the first `except` prints `sorry, cake is sold out`. `soup` is not in the dictionary:
`sell` raises a plain `ShopError`, which the first `except` does not fit (a `ShopError` is not a kind of
`OutOfStockError`), so the second prints `problem: we do not sell soup`. The narrower block goes first:
Python runs the first one that fits.

If nothing catches your exception, the traceback shows its name, like any other error:
`OutOfStockError: cake is sold out`.

<Predict code={examples.predict} output={'ok tea\nnext\nOutOfStockError cake\nnext\n'}>

Which lines are printed? Think about what `type(error).__name__` gives, and about the `finally` block.

</Predict>

<TryThis>

- In the `divide` panel, change the last line to `print(divide(1, "a"))`. A `TypeError` is raised, which the
  `except` block does not name. `finally runs` is printed before the run stops with a `TypeError`.
- In the `shop` panel, swap the two `except` blocks, so `except ShopError` comes first. Run it: `cake` now prints
  `problem: cake is sold out`, because every `OutOfStockError` is also a `ShopError` and the first block that fits wins.

</TryThis>

## One error from another: `raise … from`

Inside a shop, a missing price is a `KeyError` from the dictionary. A caller shouldn't need to know
that the prices live in a dictionary; it should get a `ShopError`, which it can catch. So you catch
the `KeyError` and raise your own error instead. Write `from error` after it: that keeps the original
error as the **cause** of the new one.

<PythonPanel code={examples.priceOf} />

The program prints `2.5`, then stops with **two** tracebacks. The first ends with `KeyError: 'cake'`,
the error that really happened, in line 10. Then comes the line
`The above exception was the direct cause of the following exception:`, and the second traceback
ends with `ShopError: no price for cake`. The caller sees your error, and whoever reads the traceback
still sees where it came from. This is described in <DocLink doc="tutorial:exception-chaining" />
and <DocLink doc="reference:raise" />.

Without `from error`, Python shows both tracebacks as well, but joins them with
`During handling of the above exception, another exception occurred:`. That reads like a second
accident inside the `except` block; `from` says that the new error is on purpose. With `from None`
only your error is shown, and the `KeyError` is hidden.

## Common mistakes

- **Putting code into `try` that belongs in `else`.** The line that uses the result goes into `else`, so that its own
  errors are not mistaken for the one you expected.
- **Putting code into `finally` that should only run on success.** `finally` runs after a failure too. A line such as
  "saved" belongs in `else`.
- **`return` inside `finally`.** It replaces whatever the `try` block did: its result, and even an
  error. In the panel after this list, `save` raises a `ValueError` and still returns `'saved'`; the error is gone
  without a trace. Python 3.14 warns before the program runs:
  `SyntaxWarning: 'return' in a 'finally' block`. Keep `return` (and `break`) out of `finally`.
- **Forgetting the base class.** `class OutOfStockError:` without `Exception` can be created, but
  `raise OutOfStockError("cake")` fails with `TypeError: OutOfStockError() takes no arguments`, and a bare `raise OutOfStockError` with `TypeError: exceptions must derive from BaseException`.
- **Inheriting from `BaseException` or catching `Exception` everywhere.** Inherit from `Exception`, and catch the
  narrowest class that fits.

<PythonPanel code={examples.finallyReturn} />

**Takeaway:** `try` runs first, `except` runs if the named error was raised, `else` runs only if nothing was
raised, and `finally` runs always, even for an error nobody catches and even when the `try` block returns. Your own
exception is a class that inherits from `Exception` (or from your own base class), and callers catch it by name.
`raise MyError(...) from error` turns one error into another and keeps the first as its cause.
