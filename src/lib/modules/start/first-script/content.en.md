<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

A program is a list of instructions. You write them as lines of text, and Python carries them out
one after the other, from the top line to the bottom one. Here is a whole program with three
instructions and a note at the top:

<PythonPanel code={examples.hello} />

Press **Run in browser**. The output appears below the code: two lines of text and the number 42.

What happened, line by line:

- The first line starts with `#`. Everything after a `#` is a **comment**, a note for the people
  who read the code. Python skips it.
- `print("Hello!")` is an instruction: call the function <DocLink doc="print" /> and give it the
  text `"Hello!"`. A **function** is a named piece of work; the parentheses after its name say "do
  it now, with this".
- Text in quotes is a **string**. The quotes mark where the text begins and ends; they are not
  printed.
- `print(7 * 6)` has no quotes. Python first works out `7 * 6` and then prints the result, `42`.

<TryThis>

- Change the text in the second line and run the program again.
- Put quotes around the sum: `print("7 * 6")`. Now Python prints the text as it is, `7 * 6`,
  instead of calculating.
- Delete the closing parenthesis in one line and run it. Python refuses to start and reports a
  `SyntaxError`: it can't read the line. Chapter 0 comes back to error messages.

</TryThis>

## Several things in one print

`print` takes more than one value. Separate them with commas, and it prints them on one line with a
space between them. A `print()` with nothing inside prints an empty line.

<PythonPanel code={examples.several} />

`3 + 0.5` comes out as `3.5`: Python calculated it before printing, as before.

<TryThis>

- Swap the first two lines. The output changes order too: the order of the lines is the order of the
  work.
- Add `print("Done")` as the last line.

</TryThis>

**Takeaway:** a program runs its lines from top to bottom. `print(...)` shows values; text goes in
quotes, calculations don't. Comments start with `#` and are only for people.
