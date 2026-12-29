<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

You write a function that counts the words in a text, try it with one sentence, see the right
number and move on. Weeks later it gives a wrong number for a text somebody pasted in. A
**test** is a small piece of code that calls your function with an input whose answer you already
know and checks the result. You write it once, and from then on the computer repeats the check
for you, every time you change something. This lesson shows how to write tests, and what to do
when one fails or when a program does something you did not expect: **debugging**, the search for
the **bug**, the mistake in the code.

## A test with assert

You already know `assert` from the lesson on defensive input
(<DocLink doc="reference:assert" />): if its condition is false, the program stops with
an <DocLink doc="AssertionError" />. That is all a test needs. Here is a first try at `word_count`,
with three checks whose answers you know in advance:

<PythonPanel code={examples.buggy} />

The first two checks pass, so they print nothing. The third one stops the run:
`AssertionError`, pointing at line 7, `assert word_count("") == 0`. An empty text has no words, but
the function answers `1`: it counts the spaces and adds one, and an empty text has no space to count.
The test found a bug that the two friendly examples hid. Inputs at the edge of what is allowed
(an empty text, a single item, zero, a very long text) are the ones to test on purpose, because
that is where bugs live.

Fix the function by letting <DocLink doc="str.split" /> do the work: without an argument it cuts a
text at every run of whitespace, and an empty text gives an empty list. With two more edge cases, a
double space and a text made only of spaces:

<PythonPanel code={examples.fixed} />

All five checks pass, and the program prints `All checks passed`. This is a reasonable test already,
but it has two weaknesses. The first failing `assert` stops the program, so you only ever learn
about one problem at a time. And the report is only a line number and the word `AssertionError`,
without saying what the function returned.

## A test with unittest

Python's standard library comes with the module <DocLink doc="lib:unittest" /> for exactly this.
A test is a method in a class that inherits from <DocLink doc="unittest.TestCase" />. The method
name must start with `test`. Inside, you use the methods of `TestCase` instead of a bare
`assert`:

- `assertEqual(a, b)` (<DocLink doc="unittest.TestCase.assertEqual" />) fails if `a` and `b` are not equal, and
  its report shows both values.
- `assertRaises(ValueError)` (<DocLink doc="unittest.TestCase.assertRaises" />) checks that the code **raises** the
  given kind of exception. It is used with `with`
  (<DocLink doc="reference:with" />): the lines in the `with` block must end in that exception,
  otherwise the test fails.

<PythonPanel code={examples.suite} />

Each method is one test, and unittest runs them all, one after the other, even when one fails.
For every test it prints one line ending in `ok`, then `Ran 4 tests in` and the time it took, and
at the end `OK`. The time changes from run to run, and the tests run in alphabetical order of
their names, not in the order you wrote them. `test_not_text` checks that `word_count(5)` does fail
with an `AttributeError`, because a number has no `split`: a test may also pin what a function
does with wrong input.

unittest writes this report to the **error stream** (the place where error messages go,
next to the normal output), and the panel shows both in the same box.

The last two lines start the tests. <DocLink doc="unittest.main" /> finds every `TestCase` class in
the file and runs its tests, and `verbosity=2` asks for one line per test. The
`if __name__ == "__main__":` guard from the lesson on your own modules keeps the tests from running
when another file imports this one. On your own computer you put the tests in a file such as
`test_words.py` and run it like any program, or you run `python -m unittest` in the terminal, which
finds the files whose names start with `test` by itself. A package called
`pytest`, which you install separately, is popular too: it needs only plain `assert`
statements and writes a more detailed report.

Now see what a failing test looks like. Change the body of `word_count` back to the first,
faulty version, `return text.count(" ") + 1`, and run the panel again. Two tests fail, and for each
unittest prints the test, the line, and what it compared: `AssertionError: 1 != 0` for the empty
text and `AssertionError: 3 != 2` for `"a  b"`. The last line is `FAILED (failures=2)`. You see all
problems at once, with the values, and you know which function to fix.

<Predict code={examples.predict} output={'n=3 total=3\nn=5 total=8\ntotal * 2=16\n'}>

The loop adds two numbers, and `print` shows values the way the next section describes. Which three
lines are printed?

</Predict>

## Debugging: finding out what is wrong

A test tells you that something is wrong. Finding why is a method, not luck:

1. **Read the traceback from the bottom.** The last line names the kind of error and its message,
   the line above it shows the line of your code that failed. Start there, not at the top.
2. **Reproduce it with the smallest input.** If a list of a thousand entries gives a wrong answer,
   find a list of two entries that does. Fewer values mean fewer places to look.
3. **Look at the values, do not guess.** Put a `print` into the code that shows what the names
   hold. The f-string `f"{total=}"` (<DocLink doc="tutorial:f-strings" />) is made for this: it
   writes the name, an equals sign and the value, so you do not have to type the label yourself.
4. **Check your assumptions.** You believe the list is never empty, the loop runs three times, the
   name holds a number. One of these beliefs is wrong, or you would not be searching. Test each
   one, with a `print` or an `assert`.
5. **Explain the code line by line, out loud.** Tell somebody, or a rubber duck on your desk, what
   each line does. Saying it slowly makes you read what the code does, not what you meant it to do.

Here is a function that should give the average of a list of prices. For `[2, 4, 6]` it should
give `4.0`, but it does not:

<PythonPanel code={examples.debug} />

The output is `i=1 total=4`, `i=2 total=10` and then `3.3333333333333335`. Look at the first
line: after the first round `total` is `4`, not `2`. The loop starts at `i=1`, so the price at
position `0` is never added. `range(1, len(prices))` should be `range(len(prices))`. Without the
`print` line you could stare at the code for a long time. With it, the wrong number shows up at once.
When you have found the bug, delete the debugging `print` and keep the test.

On your own computer there is a tool for the same job, a **debugger**. The
function <DocLink doc="breakpoint" /> pauses the program at that line and opens <DocLink doc="lib:pdb" />,
where you type commands to look at names and go on line by line. It waits for your typing, so it
belongs in the terminal and not in this panel. The step-through in the other lessons does the same
thing with pictures.

<TryThis>

- In the last panel, change `range(1, len(prices))` to `range(len(prices))` and run it. The lines
  are now `i=0 total=2`, `i=1 total=6` and `i=2 total=12`, and the result is `4.0`.
- In the unittest panel, replace `len(text.split())` with `text.count(" ") + 1` and run it. Two tests
  fail, the last line is `FAILED (failures=2)`.
- In the unittest panel, add a test `test_one_word` that checks `word_count("hello")` against `1`.
  The report now says `Ran 5 tests`.

</TryThis>

## Common mistakes

- **Testing only the easy case.** A test with `"one two three"` alone passes with the faulty
  function. Add the empty text, one word, extra spaces.
- **Computing the expected answer with the code under test.** `assertEqual(word_count(text), word_count(text))` is always true. Write the answer you know, such as `3`, directly.
- **A method name that does not start with `test`.** unittest silently ignores it: it never runs and
  never fails. If the count in `Ran 4 tests` is lower than you expect, look at the names.
- **Forgetting `self`.** Inside a test method you write `self.assertEqual(...)`, not `assertEqual(...)`.
- **Changing the test until it passes.** When a test fails, first decide whether the function or the
  test is wrong. Do not just edit the expected value to match.
- **Leaving debugging `print` calls in.** Remove them when the bug is fixed.

**Takeaway:** A test calls your code with an input whose answer you know and checks the result: first with
`assert`, then with `unittest`, where each `test_...` method of a `TestCase` runs on its own and
`assertEqual` and `assertRaises` show what went wrong. Test the edge cases, such as empty input. To find a bug,
read the traceback from the bottom, shrink the input, look at values with `print(f"{x=}")` and check
what you assumed.
