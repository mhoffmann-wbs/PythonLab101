<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Every programmer sees errors, every day. An error isn't a verdict on you; it is Python telling you
exactly where it got stuck. The message looks cryptic at first, but it always has the same parts,
and once you know them, you can read it in seconds.

Python reports an **error** (also called an **exception**) when it can't carry out an instruction. The
report is called a **traceback**. The kinds of errors are listed under <DocLink doc="exceptions" />. Here is a program with a mistake in line 4: `quantity` was never
given a value. Run it:

<PythonPanel code={examples.runtime} />

The panel shows the output first, then the error. Two lines were printed before it went wrong, and
`Done` was never reached:

```text
Item: tea

Traceback (most recent call last):
  File "main.py", line 4, in <module>
    print("Cost:", price * quantity)
                           ^^^^^^^^
NameError: name 'quantity' is not defined
```

(The panel shows the output and the traceback in separate boxes; the empty line above only
separates them here.) Read the traceback from the bottom up:

1. **The last line** is the most important. It starts with the **type** of the error, `NameError`,
   then a colon and a **message** in words: `name 'quantity' is not defined`.
2. **The code line** above shows the instruction that failed, and the `^` markers underline the part
   Python was looking at when it failed: `quantity`.
3. **The `File` line** above that says where: `main.py` is your program and `line 4` is the line
   number. Lines are counted from 1, and blank lines and comments count too. The end of that line,
   `in <module>`, means "at the top level of your program".

Below the traceback, the panel adds a short box with an explanation in plain words. That box is a
helper of this app, not a part of Python; the traceback above it is exactly what Python says. For
this error the box is headed **Unknown name**.

<Predict code={examples.predict} output={'one\n'}>

The program fails in the middle line: `10 / 0` can't be worked out. Which output appears
before the error?

</Predict>

The text before the error is kept because Python had already run those lines. The error only stops
the program at the line where it happens.

## Two kinds of errors

**Runtime errors** like the one above happen while the program is running. Everything before the
failing line has run, and its output is shown. The names you will meet most often:

- `NameError`: you used a name that has no value yet, often because of a typo or a missing assignment.
- `TypeError`: a value has the wrong type for the instruction.
  `print("Age: " + 30)` stops with `TypeError: can only concatenate str (not "int") to str`: `+`
  joins text to text, but `30` is a number. Use a comma instead: `print("Age:", 30)`.
- `ZeroDivisionError`: `print(10 / 0)` stops with `ZeroDivisionError: division by zero`. Dividing
  by zero has no answer.

Each type has its own entry in the documentation, with a short description of when it
happens: <DocLink doc="NameError" />, <DocLink doc="TypeError" /> and <DocLink doc="ZeroDivisionError" />.

**Syntax errors** are found before anything runs. Python first reads the whole program, and if a line
isn't valid Python (a missing bracket, a stray symbol), it refuses to start, so nothing is printed,
not even the lines above the mistake. Here, `Start` is not printed:

<PythonPanel code={examples.syntax} />

A syntax error has no `Traceback (most recent call last):` heading, only the file, the line, the
code line and a single `^`, followed by `SyntaxError: invalid syntax` (see <DocLink doc="SyntaxError" />). The `^` points to the spot where Python
noticed the problem. The real mistake can be a little earlier, so look at the end of the previous line too.
Here the box below the traceback is headed **Invalid syntax**.

<TryThis>

- In the first panel, change `quantity` to `1` and run it again. All three lines print, and the program
  is fine.
- Put `print("Age: " + 30)` into a panel and run it. Read the last line, then fix it with a comma.
- In the second panel, delete the `+` before the closing bracket. The program runs.

</TryThis>

## Common mistakes

- **Reading from the top.** The first lines of a traceback are the route; the last line is the
  answer. Start at the bottom.
- **Ignoring the line number.** The error is on that line or just before it. Look there first, before changing
  anything else.
- **Fixing the wrong thing.** After a change, run the program again. A fixed error often reveals the next
  one, because Python stops at the first.
- **Dismissing the hint.** A message such as `Did you mean: 'price'?` is Python's guess at a typo.
  Check it; it is often right.

**Takeaway:** read a traceback from the bottom: the last line gives the error type and a message, the line
above it shows the code, and the `File` line gives the line number. A syntax error is found before
anything runs; a runtime error stops the program at its line, after earlier output was printed.
