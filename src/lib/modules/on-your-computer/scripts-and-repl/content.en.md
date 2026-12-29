<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

With Python installed, you can do on your computer what the panels did for you: run a script and talk
to the interpreter. You already know both ways from the chapter on the interpreter: a **script** is a
file that runs from top to bottom, and the **REPL** is the interactive prompt. This page shows the
commands. They go into a terminal, as described in "Installing Python". The commands use `python`; on
macOS and Linux write `python3`, and on Windows `py` works as well.

## Run a script

1. Make a folder for your practice files, for example `python-practice`, in your documents.
2. Create a text file `hello.py` in it, with this one line, and save it:

```python
print("Hello, world!")
```

3. Open a terminal and go to the folder. The command **`cd`** (change directory) moves the terminal into a
   folder, and `dir` on Windows or `ls` on macOS and Linux lists what is in it:

```bash
cd Documents/python-practice
ls
python hello.py
```

The last line hands the file `hello.py` to the interpreter. It prints `Hello, world!` and returns you to the
prompt. Python looks for the file in the folder the terminal is in, which is why the `cd` comes first. If
Python says it cannot open the file, the terminal is in a different folder.

## The REPL

Type `python` alone, with no file name, and the interpreter starts interactively:

```bash
python
```

It shows the prompt `>>>` and waits, as in the chapter on the interpreter: you type a line, it runs it,
echoes values and waits for the next. To leave, type `exit()` and press Enter, or press Ctrl-D (macOS and
Linux) or Ctrl-Z and then Enter (Windows). The tutorial page <DocLink doc="tutorial:interactive" />
describes it.

Often you want both: run a script, then look around in its names. The option `-i` does that. It runs
the script and then stays in the REPL, with all the script's names still there:

```bash
python -i hello.py
```

## Command line arguments

A command can take extra words after its name, called **arguments**. Python puts them into a list
**`sys.argv`** (from "argument vector"), in the module <DocLink doc="lib:sys" />. The first item is the
name of the script, the following items are the arguments, always as text. Here is a script `greet.py`
that greets the name you give:

```python
import sys

name = sys.argv[1]
print("Hello,", name)
```

You start it with the name after the file name:

```bash
python greet.py Ada
```

It prints `Hello, Ada`. In `sys.argv` the list is `['greet.py', 'Ada']`, so `sys.argv[1]` is `'Ada'`.
A name with spaces goes in quotes, `python greet.py "Ada Lovelace"`, so that it counts as one argument.
Even `python add.py 2 3` gives you the texts `'2'` and `'3'`: convert with `int` first, as with
`input()`.

The panels on this page run without arguments, and for them `sys.argv` is set as if you had started `main.py`. This panel shows
what the list looks like then:

<PythonPanel code={examples.argv} />

The list has one item, the name of the program, `main.py`, so `len` gives `1`. That is also what
`sys.argv` is when you run a script on your computer without arguments: the list always holds at least
the script's name. The reference page is <DocLink doc="sys.argv" />.

<Predict code={examples.argv} output={"['main.py']\n1\n"}>

No arguments were given. What do the two lines print?

</Predict>

## Run a module with -m

Python can also start a module by its name instead of a file name, with the option `-m`:

```bash
python -m greet Ada
```

This looks for the module `greet` the way an `import` would, and runs it as the main program. That is
the use of `__name__ == "__main__"` from the chapter on modules, and it is why the tools that come with
Python are started this way, such as `python -m pip`. The option is described
in <DocLink doc="using:option-m" />, and <DocLink doc="tutorial:modules-as-scripts" /> shows how a module
can be both imported and run. All options of the command are in <DocLink doc="using:cmdline" />.

<TryThis>

- Make `hello.py` as described, run it, then change the text and run it again.
- Write `greet.py` and run `python greet.py` with no name. You get an error, see below.
- In the REPL, type `2 ** 10` and press Enter. Leave with `exit()`.

</TryThis>

## Common mistakes

- **Typing `python hello.py` inside the REPL.** At the `>>>` prompt, Python reads Python, not terminal
  commands, and the line is a `SyntaxError`. Leave with `exit()` first.
- **Being in the wrong folder.** `python hello.py` looks in the current folder. Use `cd` to move there, and
  `ls` or `dir` to check that the file is listed.
- **Saving as `hello.py.txt`.** Some editors add `.txt` to the name. Check that the file really ends
  with `.py`.
- **Starting `greet.py` without an argument.** `sys.argv[1]` does not exist then, and the run stops with
  `IndexError: list index out of range`.
- **Doing arithmetic on arguments.** Arguments are text, so `sys.argv[1] + sys.argv[2]` for `2` and `3`
  is `'23'`.

**Takeaway:** `python hello.py` runs a script in the current folder, `python` alone opens the REPL, and
`python -i` does both. Extra words on the command line arrive as text in `sys.argv`, with the script's
name first. `python -m name` runs a module as the main program.
