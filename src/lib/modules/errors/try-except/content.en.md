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

A café till asks "How many cups?" and a customer types `two`. The program has no way to turn
`two` into a number, and without help it stops with an error. Some errors are not bugs in your
program but things the outside world does: people type what they like. For those you can say in
advance what should happen instead. That is called **handling** an exception (or **catching**
it). The idea is described in <DocLink doc="tutorial:handling-exceptions" />.

## try and except

A **try statement** has two parts:

```python
try:
    count = int(text)
except ValueError:
    print("That is not a whole number.")
```

- The **try block** (the indented lines under `try:`) is run first, line by line, as usual.
- If a line in it raises a `ValueError` (a kind of exception, see <DocLink doc="ValueError" />), Python
  **skips the rest of the try block** and runs the **except block**, the indented lines under
  `except ValueError:`. Then the program carries on after the whole statement.
- If nothing goes wrong, the except block is **skipped** and the program carries on after it.

The words `try` and `except` are described in <DocLink doc="reference:try" />.

## The program leaves the try block

Press → or **Play**. The program asks for a number of cups, and `two` is typed. Watch where the ▶
goes after line 4.

<StepPlayer spec={specs.count} trace={traces.traces.count} />

Watch these steps:

- `input` prints the prompt and takes `two`, so `text` points to `'two'`. The `try:` line itself does
  nothing, the ▶ moves straight on into the try block.
- Line 4, `count = int(text)`, fails: the step reads that line 4 raises
  `ValueError: invalid literal for int() with base 10: 'two'`. `count` never gets a value, as you
  can see in the `Global` frame.
- Because the exception is **caught**, the program does not stop. The ▶ never visits line 5: that
  line is skipped, so `Total:` is not printed. It jumps to the `except ValueError:` line and from
  there into line 7.
- Line 7 prints `That is not a whole number.`, and line 8, after the try statement, prints `Thanks`.

With `2` typed instead, line 4 works, line 5 prints `Total: 5.0`, the except block is skipped and
line 8 prints `Thanks`.

## The message, and several kinds of error

Writing `except ValueError as error:` gives the exception a name, here `error`, inside the except
block. Printing it shows its **message**, the text after the colon in a traceback. A try statement
may have several except blocks, one per kind of exception, and Python runs the first one that fits.
This panel divides a bill:

<PythonPanel code={examples.several} />

Run it three times. With `4` it prints `Each pays 3.0` and `Done`. With `two` it prints
`Problem: invalid literal for int() with base 10: 'two'`, the message of the `ValueError`. With `0` there
is no text problem, but `price / people` raises a <DocLink doc="ZeroDivisionError" />, so the
second block prints `Nobody to share with.` After each of them, `Done` is printed.

When two kinds of problem get the same reaction, list their names in a tuple, in round brackets:

<PythonPanel code={examples.pair} />

With `two` or with `0` the output is the same, `Please type a whole number above zero.`, followed by `Done`.

## Only the named kind is caught

An except block catches only the kinds it names. Anything else is not handled and stops the
program as always. In this panel only `ValueError` is named:

<PythonPanel code={examples.notCaught} />

`two` is handled. But with `0`, the `ZeroDivisionError` is not named, so the program stops
with `ZeroDivisionError: division by zero` and `Done` is never printed.

This is also why the try block should be **small**: put into it only the lines that can fail in the
way you expect. The more lines it holds, the more likely an except block hides a mistake you did not
expect, such as a typo that is also an error. And name the kind of error you expect, rather than
catching everything: that way real bugs still show up.

## Ask forgiveness, or look first

Python programmers have two names for two styles. **LBYL** ("look before you leap") checks first:
`if text.isdigit():` and only then convert. **EAFP** ("it is easier to ask forgiveness than
permission") just tries and handles the failure: `try:` and `except ValueError:`. Both are described
in the glossary, <DocLink doc="glossary:lbyl" /> and <DocLink doc="glossary:eafp" />.

<PythonPanel code={examples.look} />

This works for `2` and for `two`, but `isdigit` (<DocLink doc="str.isdigit" />) is a stricter test than
`int` itself: `"-3".isdigit()` is `False`, although `int("-3")` is `-3`. The check has to know every
rule of the conversion, while the try statement lets <DocLink doc="int" /> decide. For input from people,
Python code usually does the second.

<Predict code={examples.predict} output={'skipped x\nskipped 2.5\n14\n'}>

A loop converts four pieces of text and adds them up. Which lines are printed, and what is the
final total?

</Predict>

<TryThis>

- In the bill panel (the first one), delete the two lines `except ZeroDivisionError:` and
  `print("Nobody to share with.")`, then run it and type `0`: the run stops with
  `ZeroDivisionError: division by zero`, because nothing names that kind of error any more.
- In the same panel, with the lines restored, change `print("Problem:", error)` to `print("Problem:", error, "!")` and type
  `abc`. The message now ends in `'abc' !`.

</TryThis>

## Common mistakes

- **Putting too much in the try block.** If the whole program is inside `try:`, every failure
  looks the same. Put only the line that can fail, and what depends on its result, into it.
- **Using the result after a failed try.** In the step-through, `count` never got a value. A line
  after the try statement that reads `count` stops with `NameError: name 'count' is not defined`.
  Either handle the failure so that `count` gets a value, or keep everything that needs it
  inside the try block.
- **Naming the wrong kind of error.** `except ValueError:` does not catch a `ZeroDivisionError`.
  The program stops, as without the try statement.
- **Forgetting the colon or the indentation.** `except ValueError` without the colon is a syntax
  error, and an except line that does not start at the same indentation as its `try:` is
  an <DocLink doc="IndentationError" />.

Handling is only half of the story. Chapter 13 shows how to raise an exception yourself and how
a try statement can also have `else` and `finally` parts. For now you only need `try` and `except`.

**Takeaway:** `try:` runs a block, and if it raises the exception named after `except`, the rest of the block is
skipped, the except block runs, and the program goes on after the statement. `as error` gives you the message. Several
except blocks, or a tuple of names, cover several kinds, and any kind that is not named still stops the program.
Keep the try block small.
