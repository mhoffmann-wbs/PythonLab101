<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

The computer's processor can't read Python. It only understands very low-level machine instructions.
Something has to translate. For Python, that something is the **interpreter**: a program that reads your
Python code and carries it out. Python is called an <DocLink doc="glossary:interpreted" /> language
for this reason: you give the interpreter your code, and it runs it straight away. This app starts an interpreter
for you each time you press **Run in browser**.

## Two ways to talk to the interpreter

**A script.** You write the instructions into a file, a **script**, and hand the whole file to the
interpreter. It runs the lines from top to bottom, then stops. Every panel in this course is a script.
On your own computer a script is a file such as `hello.py`; running it takes one command in a terminal,
which a later chapter shows.

**The REPL.** The interpreter can also work interactively. You type one line, it runs that line
at once and waits for the next. It shows a prompt, `>>>`, where you type. The name **REPL** stands for
**R**ead, **E**valuate, **P**rint, **L**oop: it reads your line, works it out, prints the
result and loops back for the next line. Python's tutorial calls
this <DocLink doc="tutorial:interactive" />.

A session looks like this. The lines after `>>>` are typed by you, the others are the replies:

```text
>>> 3 + 4
7
>>> print("hi")
hi
>>> 20 * 3
60
>>> "tea"
'tea'
```

Notice the difference. In the REPL, a **value typed on its own line is echoed**: `3 + 4` shows `7`
without a `print`. Text is echoed with its quotes (`'tea'`), because the REPL shows the value the
way Python writes it in code. A `print(...)` shows only the text.

## Scripts are quiet

In a script, nothing is echoed. Python still works out a line such as `3 + 4`, but throws the result
away. Only `print` puts something on the screen. Run both lines of this script:

<PythonPanel code={examples.bare} />

The output is `7`, once: it comes from the second line. The first line was worked out and then
forgotten. Because the panels in this course run scripts, you need <DocLink doc="print" /> whenever you
want to see a value.

<Predict code={examples.predict} output={'a\nb\n'}>

The middle line works out `2 * 5`. What does this script print?

</Predict>

<TryThis>

- Put `print(` and `)` around `3 + 4` in the first line, so that both lines print. The output
  becomes `7` twice.
- Open the sandbox page of this app. It works like the REPL: it echoes the value of a line you
  type on its own.

</TryThis>

## Common mistakes

- **Expecting a script to echo values.** `3 + 4` alone in a script gives no output. The panel then tells you
  that the code ran without printing anything. Add `print`.
- **Typing `>>>` yourself.** The prompt is shown by the REPL. In a script, a line that starts with `>>>`
  is a `SyntaxError`.
- **Treating the REPL like a saved file.** What you type in the REPL is gone when you close it.
  A script is a file you keep and run again.

**Takeaway:** the interpreter reads your code and runs it. A script is a file that runs top to bottom
and shows only what `print` shows. The REPL (`>>>`) runs one line at a time and echoes the value of
a line typed on its own.
