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

Python raises exceptions for things it cannot do, such as `int("two")`. But Python cannot know what
is wrong for _your_ program: nothing in the language says an age must not be negative. A function
of yours can find such bad data, and it can say so by **raising** an exception itself. The
statement is described in <DocLink doc="reference:raise" /> and in the
tutorial, <DocLink doc="tutorial:raising" />.

## raise

```python
raise ValueError("age cannot be negative")
```

This line does two things. `ValueError("age cannot be negative")` creates an **exception object**,
the same kind of object Python creates for its own errors, with the text as its message. Then
`raise` stops the function right there: no line after it runs, and Python starts looking for
something that handles the exception. The function does not return a value.

The usual shape is a check at the start of a function:

```python
def check_age(age):
    if age < 0:
        raise ValueError("age cannot be negative")
    return age
```

With a good age, the `if` is not true and the function returns the age as usual. With a bad one,
the function ends at `raise`, and the `return` is never reached.

## How the exception travels

Here `read_age` converts text to a number and hands it to `check_age`. The call sits inside a try
statement at the top. Press → or **Play** and watch the frames, and watch which lines run.

<StepPlayer spec={specs.raise} trace={traces.traces.raise} />

Watch these steps:

- The two `def` statements make the functions, then line 13 calls `read_age("-4")`, and
  `read_age` calls `check_age`. Three frames are on the stack: `Global`, `read_age` and
  `check_age`.
- Line 3 raises `ValueError: age cannot be negative`. The `ValueError` object is created and the
  function stops.
- `check_age()` does not catch the `ValueError`, so its frame goes away. The exception goes on at
  line 9 in `read_age()`, where the call was.
- `read_age()` does not catch it either: its frame goes away, and the exception goes on at line 13
  in the `Global` frame, where the call was.
- Here a try statement is waiting. Python skips the rest of the block and jumps to line 14, the
  `except ValueError as error:` line. The `print` in line 13 never runs, so no age is printed.
  Line 15 prints `Problem: age cannot be negative`, and line 16 prints `Done`.

So an exception does not stay in the function that raised it. It passes to the caller, again and
again, and every function on the way is stopped, until a try statement with a matching `except`
catches it. Using `as error` you get the object, and printing it shows the message you wrote.

Run the same program yourself:

<PythonPanel code={examples.raise} />

## When nothing catches it

Take away the try statement and the same chain ends differently:

<PythonPanel code={examples.uncaught} />

Nothing prints, not even `Done`. The program stops with this traceback:

```text
Traceback (most recent call last):
  File "main.py", line 12, in <module>
    print(read_age("-4"))
          ~~~~~~~~^^^^^^
  File "main.py", line 9, in read_age
    return check_age(age)
  File "main.py", line 3, in check_age
    raise ValueError("age cannot be negative")
ValueError: age cannot be negative
```

Read it from the bottom up. The last line is the exception: its kind and your message. The `File`
entry above it shows the line that raised it, here line 3 in `check_age`. The entries above that
are the route back: `check_age` was called from line 9 in `read_age`, which was called from line 12
at the top of the program (`<module>`). The `~~~^^^` marks show which part of the line was running.
It is the same route the frames took in the step-through, read the other way round.

## Where to catch it

A try statement can sit at any level on the route. Put it where something sensible can be done
about the problem. `check_age` cannot decide what to do: it does not know whether the age came
from a form, a file or a typing mistake. The code at the top knows it is reading input from
someone, so it can print a message or ask again. Functions in the middle usually let the
exception pass.

Sometimes a middle function wants to do something and still pass the exception on, for example
print a note. A bare `raise` inside an `except` block raises the exception being handled again:

<PythonPanel code={examples.reraise} />

The output is `read_age: could not use -4`, then `Problem: age cannot be negative`, then `Done`.
The note comes first, from the middle function, and the top level still gets the same
`ValueError` with the same message.

## Choosing the kind

Pick the built-in kind that says what is wrong. `ValueError` means the type is fine but the value
is not (a negative age). `TypeError` means the value is of the wrong type (text where a number is
needed). The complete list is in <DocLink doc="exceptions" />, and a caller can handle the two
kinds differently:

<PythonPanel code={examples.kinds} />

`double(4)` gives `8`. `double(-1)` is a number, but a bad one, so it raises
a <DocLink doc="ValueError" /> and prints `bad value: number cannot be negative`. `double("7")` is
the wrong type, so it raises a <DocLink doc="TypeError" /> and prints
`bad type: number must be an int or a float`. A message that says what was wrong helps whoever
reads it.

<Predict code={examples.predict} output={'tea\nProblem: no such item\nDone\n'}>

The loop calls `pick` twice, once with index `0` and once with index `5`. Which lines are
printed?

</Predict>

<TryThis>

- In the panel that runs the step-through's program, change `read_age("-4")` to
  `read_age("30")`: no exception is raised, so the `print` prints `30` and then `Done`.
- In the same panel, change `ValueError` in the `raise` line to `TypeError` and run it: the
  `except ValueError` no longer fits, so nothing handles the exception and the run ends with
  `TypeError: age cannot be negative`.
- In the bare `raise` panel, delete the line `raise` and run it: the exception is gone, `read_age`
  returns `None`, and the output is `read_age: could not use -4`, then `None`, then `Done`.

</TryThis>

## Common mistakes

- **Expecting code after `raise` to run.** `raise` ends the function (or the try block) at once.
  The line below it is never reached.
- **Forgetting to call the exception.** `raise ValueError` also works (Python creates the object
  for you), but it has no message. Write `raise ValueError("what was wrong")`, so the
  reader of the traceback knows.
- **Raising and then catching in the same function without need.** If the same function that
  raises can also handle the problem, a plain `if` and `else` is simpler.
- **Catching too early.** A function that catches an exception, prints a note and carries on can
  hide the problem from its caller, which then continues with a missing result (like the `None`
  above). When the caller should know, pass it on with a bare `raise`.
- **Writing `raise` without a try statement and wondering why it stops.** That is its purpose:
  without a matching `except`, the program ends with a traceback.

**Takeaway:** `raise ValueError("message")` creates an exception and ends the function at once;
the exception passes to the caller, again and again, until a matching `except` catches it or the
program stops with a traceback, which you read from the bottom up. Catch where something sensible
can be done, use a bare `raise` to pass it on after a note, and pick the kind that fits:
`ValueError` for a bad value, `TypeError` for a wrong type.
