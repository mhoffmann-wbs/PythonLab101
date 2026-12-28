<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
	import specs from './traces.ts';
	import traces from './traces.generated.json';
</script>

Everything your program keeps in variables is gone when it ends. A shopping list that should still
be there tomorrow has to be stored somewhere that outlives the program: in a **file**, a named piece
of text (or other data) kept on the disk. This module is about **text files**, files you could open
in a plain editor. Python reads and writes them through a **file object**, an object that stands
for one open file (see <DocLink doc="glossary:file-object" />).

The panels on this page work with a small folder. The files in it are listed above the code, and
after a run the panel also shows the files the program wrote or changed.

## Opening a file

`open("shopping.txt", encoding="utf-8")` (see <DocLink doc="open" />) opens the file with that name
and gives back a file object. Text on a disk is stored as bytes, and the **encoding** says which
bytes stand for which characters. `"utf-8"` is the common choice that covers every language. Name
it every time: if you leave it out, Python picks a default that can differ from one computer to the
next, and the same program may then read the same file differently.

An open file has to be closed again. The **`with` statement** does that for you: the file is open
inside the indented block, and Python closes it when the block ends, even if an error stops the
block early (see <DocLink doc="reference:with" />). `with open(...) as f:` gives the file object
the name `f`. Afterwards `f.closed` is `True`.

## Reading a whole file

The method `f.read()` returns the whole content as **one string**. The line breaks are in it as
`"\n"` characters (the notation for a new line).

<PythonPanel code={examples.read} files={files.shopping} />

The output is `'milk\neggs\nflour\n'` (the `repr`, which shows the `\n` instead of starting a new
line), then `16` (the number of characters, every `\n` counts as one), then `True`: after the
block, the file is closed. The file methods are described in <DocLink doc="tutorial:file-methods" />.

## Reading line by line

A file object can be used in a `for` loop: each round gives the **next line** as a string. Every
line **keeps its `"\n"` at the end**, so `"milk\n"` is not equal to `"milk"`. Cut it off with
`line.strip()` (see <DocLink doc="str.strip" />), which removes whitespace at both ends, or with
`line.rstrip("\n")`. Press → or **Play** to read the shopping list into a list.

<StepPlayer spec={specs.lines} trace={traces.traces.lines} />

Watch these steps:

- `items = []` starts with an empty list.
- `open(...)` creates the file object. It shows up in memory, and `f` points at it. Its text is
  Python's own description of it: file name, mode `'r'` (for **r**ead) and encoding.
- The `for` line asks the file for its next line. `line` holds a **new** string, `'milk\n'`,
  with the line break still on it (short strings are drawn right next to the name).
- `line.strip()` makes another new string, `'milk'`, and `append` puts it into `items`. The list
  grows by one string per round, and in the next round `line` holds the next line.
- When the lines are used up, the loop ends and the `with` block ends. Python closes the file here.
- `print(items)` shows `['milk', 'eggs', 'flour']`, without any `\n`. `print(f.closed)` shows
  `True`. The name `f` still exists after the block, but the file behind it is closed.

`f.readlines()` returns all the lines as a list in one go, with the `"\n"` still on each, but the
loop is usually the simpler way.

## Writing and appending

The second argument of `open` is the **mode**. Without it the mode is `"r"`, read. For writing:

- `"w"` (**w**rite) **creates** the file if it does not exist, and **empties** it if it does.
- `"a"` (**a**ppend) creates it if needed and adds to the **end** of what is there.

`f.write(text)` puts the text into the file and returns how many characters it wrote. It adds **no
line break**: write `"\n"` yourself. `print("second", file=f)` is an alternative that writes the
text and a `"\n"`, just like `print` on the screen.

<PythonPanel code={examples.write} />

It prints `5` (the characters of `"first"`), then `'first\nsecond\n'`: the first block created
`log.txt` with `first` and a line break, the second block appended `second` and a line break, and
the third block read it back. In a script, a bare `f.write("\n")` prints nothing, only the number
`count` that was stored is printed.

## A file that does not exist

Reading a file that is not there stops with a <DocLink doc="FileNotFoundError" />. The message names
the file: `FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt'`. This is an
exception like those in the try/except module, so you can catch it:

<PythonPanel code={examples.missing} />

It prints `Could not read: [Errno 2] No such file or directory: 'missing.txt'`. The file name is
looked for in the program's working folder, so a typo in the name or a file in another folder gives
the same error. Mode `"w"` does not fail this way, it creates the file.

<Predict code={examples.predict} files={files.shopping} output={"16 0\n''\n"}>

The file is read twice inside the same block. What do the two lines print: the lengths of `first`
and `second`, and then `second` as a `repr`?

</Predict>

<TryThis>

- In the step-through, click **Edit code** and replace `line.strip()` by `line`. The list now holds
  `'milk\n'`, `'eggs\n'` and `'flour\n'`.
- Use `line.strip().upper()` instead. The list holds `'MILK'`, `'EGGS'` and `'FLOUR'`.

</TryThis>

## Common mistakes

- **Forgetting the `"\n"` when writing.** `f.write("milk")` followed by `f.write("eggs")` puts
  `milkeggs` into one line. Add `"\n"`, or use `print(..., file=f)`.
- **Opening with `"w"` a file that already has content.** The file is emptied the moment it is
  opened, before anything is written. To add to the end, use `"a"`.
- **Reading a file twice.** After `f.read()`, the file object is at the end, so a second `f.read()`
  returns an empty string `''`, as in the Predict above. Open the file again, or keep the first
  result in a variable.
- **Comparing a line with a word.** `line == "milk"` is `False` for `"milk\n"`. Compare
  `line.strip() == "milk"`.
- **Using the file after the block.** `f.read()` after the `with` block stops with
  `ValueError: I/O operation on closed file.` Do the reading inside the block.
- **Leaving out `encoding="utf-8"`.** It works on your computer and may read or write different
  characters on another one.

**Takeaway:** `with open(name, encoding="utf-8") as f:` opens a file and closes it at the end of
the block. `f.read()` gives the whole text, `for line in f` gives the lines with their `"\n"`
(cut with `strip()`). Mode `"w"` creates or empties, `"a"` appends, and `write` adds no line break.
A missing file is a `FileNotFoundError`, which `try`/`except` can catch.
