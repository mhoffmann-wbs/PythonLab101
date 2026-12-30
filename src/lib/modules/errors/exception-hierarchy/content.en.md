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

A pet shop sorts its animals: a goldfish is a kind of fish, a fish is a kind of animal. If a sign
says "animals are fed at 9", it covers the goldfish too. Error types are sorted the same way. A
`ZeroDivisionError` is a kind of `ArithmeticError`, and an `ArithmeticError` is a kind of
`Exception`. An `except` clause that names a type catches that type **and every kind of it**. The
whole tree is shown in <DocLink doc="exceptions:hierarchy" />.

## The part of the tree you will meet

Each line is a kind of the line above it that is indented one step less:

- `BaseException`: the top, every error type is a kind of it.
  - `KeyboardInterrupt`: raised when someone stops the program with Ctrl+C.
  - `Exception`: the family of ordinary errors, nearly all of the rest.
    - `ArithmeticError`: a calculation went wrong.
      - `ZeroDivisionError`
    - `LookupError`: a lookup found nothing.
      - `IndexError`: a list position that does not exist.
      - `KeyError`: a dictionary key that does not exist.
    - `NameError`: a name that was never given a value.
    - `TypeError`
    - `ValueError`
    - `AssertionError`

The documentation describes the top at <DocLink doc="BaseException" /> and the ordinary errors at <DocLink doc="Exception" />.
Note that <DocLink doc="KeyboardInterrupt" /> is **not** under `Exception`: it is not a mistake in your program, it is you asking it to stop. The two families have pages too:
see <DocLink doc="ArithmeticError" /> and <DocLink doc="LookupError" />.

## One clause for a whole family

`IndexError` and `KeyError` are both kinds of `LookupError`. So one `except LookupError:` catches
a missing dictionary key and a missing list position alike. Press → or **Play**.

<StepPlayer spec={specs.lookups} trace={traces.traces.lookups} />

Watch these steps:

- Line 4 raises `KeyError: 'coffee'`: the dictionary has no such key. The next step jumps straight
  to the `except` line, and the `print` of line 4 never prints.
- `except LookupError as error:` fits, because a `KeyError` is a kind of `LookupError`. The part
  `as error` gives the caught error a name. In memory, `error` now points to an object that holds
  the error: a `KeyError`.
- `type(error).__name__` is the error's type, then that type's name as text. The output line reads
  `caught KeyError`.
- After the `except` block, `error` is gone from the variables. Python removes that name when the
  block ends.
- The second lookup raises `IndexError: list index out of range`. The same clause catches it, and
  the output line reads `caught IndexError`.

## The first matching clause wins

Python checks the `except` clauses from top to bottom and runs the **first** one that fits, then
skips the rest. If a general clause comes first, it fits every error, and the specific clause below
it is never reached. Python does not warn about this. Run it:

<PythonPanel code={examples.wrongOrder} />

The output is `something went wrong`, although the second clause was written for exactly this
error. Put the specific clause first and the general one last, and each error goes to the most
fitting clause:

<PythonPanel code={examples.rightOrder} />

Now the output is `division by zero`.

<Predict code={examples.predict} output={'lookup\n'}>

A `KeyError` is raised in the `try` part. Three `except` clauses are written, in this order:
`IndexError`, `LookupError`, `KeyError`. Which of them runs, and what does the program print?

</Predict>

## `Exception` as a last resort

`except Exception as error:` catches nearly everything, so it belongs **last**, after the specific
clauses, as a safety net. To see what it caught, print the error's type name:

<PythonPanel code={examples.lastResort} />

The output is `2.0`, then `zero`, then `other: TypeError`. `8 / "x"` is a `TypeError`, and no
earlier clause fits it, so the last clause takes it. `type(error)` is the type of the caught error,
and `__name__` is that type's name as text (see <DocLink doc="type" />).

To ask whether an error is a kind of some type, use <DocLink doc="isinstance" />.
`isinstance(error, LookupError)` is `True` for a `KeyError` and for an `IndexError`.

<PythonPanel code={examples.kind} />

The output is `True`, `True`, `False`: an `IndexError` is an `IndexError` and a `LookupError`, but
not a `KeyError`.

## Why a wide catch hides bugs

A wide net also catches your own mistakes. Here `prise` is a typo for `price`:

<PythonPanel code={examples.typo} />

The output is `skipped 2.5`, `skipped 3.0`, `total: 0`. The program ran to the end and printed a
wrong total, and nothing told you why. Without the `try`, the same typo stops the run with
`NameError: name 'prise' is not defined. Did you mean: 'price'?`, which points at the problem at
once (<DocLink doc="NameError" />). A bug is easier to find when the program fails loudly.

A **bare** `except:` (with no type) is even wider: it also catches `KeyboardInterrupt`, so Ctrl+C
no longer stops the program. A good rule: catch the specific type you expect, and use `Exception`
only as the last clause. Raising errors yourself comes later, in the chapter on crafting your own
errors.

<TryThis>

- In the step-through, click **Edit code** and replace both `LookupError` with `KeyError`. The
  first lookup is still caught, then the run stops with `IndexError: list index out of range`:
  an `IndexError` is not a kind of `KeyError`.
- In the first of the two order panels (the one that prints `something went wrong`), swap the two
  `except` clauses, so `ZeroDivisionError` comes first. The output becomes `division by zero`.

</TryThis>

## Common mistakes

- **A general clause first.** `except Exception:` above `except ZeroDivisionError:` hides the
  specific clause for good. Order the clauses from specific to general.
- **Catching everything "to be safe".** `except Exception:` around a whole program also swallows
  typos such as a `NameError`, so the bug stays. Wrap only the line that can fail, and name the
  type you expect.
- **A bare `except:`.** It catches even `KeyboardInterrupt`, so Ctrl+C can no longer stop the
  program.
- **Expecting `except IndexError` to catch a `KeyError`.** The two are siblings under
  `LookupError`, not parent and child. Catch `LookupError` to cover both.

**Takeaway:** Error types form a tree: `ZeroDivisionError` is under `ArithmeticError`, `IndexError`
and `KeyError` are under `LookupError`, and nearly everything is under `Exception`, with
`BaseException` at the top. An `except` clause catches its type and all kinds of it, the first
matching clause wins (specific first, `Exception` last), and a catch that is too wide hides bugs.
