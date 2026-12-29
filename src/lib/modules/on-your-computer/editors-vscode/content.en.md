<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

You can write a Python file in any plain text program, and run it from a terminal as the last page showed.
It gets more comfortable in an **editor** made for code. It colours the words of your program, so that
keywords, strings and numbers are easy to tell apart. It underlines mistakes before you run anything, it
completes names while you type, and it has a button that runs the file. A bigger editor with many such
tools in one window is called an **IDE** (integrated development environment). Python's own page on the
topic is <DocLink doc="using:editors" />.

## Visual Studio Code

**Visual Studio Code**, called VS Code, is a free editor from Microsoft that runs on Windows, macOS and
Linux. Python support comes as an **extension**, an add-on you install from inside VS Code. The steps:

1. Install Python first, as on the page "Installing Python", and VS Code from code.visualstudio.com.
2. Open the Extensions view (the square icons in the sidebar), search for **Python** and install the
   extension by Microsoft.
3. Choose **File → Open Folder** and pick your practice folder. Working with a folder, not with single
   files, is how VS Code finds your modules, and the files you create are saved in it.
4. Create a new file there, for example `hello.py`, and type your code. The extension recognises
   the `.py` ending and switches the colours on.

## Choose the interpreter

VS Code does not run Python itself. It starts the interpreter you installed, and it has to know which
one if your computer has several. Open the command palette with Ctrl-Shift-P (Cmd-Shift-P on macOS), type
**Python: Select Interpreter** and pick the entry with the version you installed. The chosen version is
shown at the bottom right of the window. If nothing is listed, Python is not installed or not found, see
the checks in "Installing Python".

## Run a file and use the terminal

With a `.py` file open, the **Run Python File** button, a triangle at the top right, runs it. VS Code opens
the **integrated terminal** at the bottom of the window, types the `python` command for you and shows the
output there. It is the same terminal you used before, already in your folder, and you can type
commands into it yourself: `python hello.py`, `python -i hello.py`, or `python -m pip install requests`. The
errors you know from the chapter on reading error messages appear there too, with the file name and the
line number. In VS Code you can click such a place to jump to that line.

## The debugger: the step-through on your own code

The memory step-through in this app showed one line at a time and what the names pointed to. A
**debugger** does the same with your own program, and VS Code has one built in. Try it on a program
you know, the sum of three numbers:

<PythonPanel code={examples.total} />

It prints `12`. In VS Code:

1. Click in the margin left of a line number, for example next to `total = total + number`. A red dot appears:
   a **breakpoint**, a place where the program stops.
2. Start the program with **Run and Debug** (the bug icon in the sidebar) or with the debug option next to
   the Run button.
3. The program runs up to the breakpoint and waits, before that line has run. The **Variables** panel shows the
   names and their values, like the frames of the step-through.
4. **Step Over** (the toolbar, or F10) runs one line and stops at the next. **Continue** (F5) runs on to the
   next breakpoint or the end.

So you see `total` and `number` change with each pass of the loop, only that it is your program now,
with no limit of 200 steps. The same idea exists in plain Python: the function <DocLink doc="breakpoint" />
stops the program at that place and opens the text debugger <DocLink doc="lib:pdb" /> in the terminal.

<Predict code={examples.total} output={'12\n'}>

You set a breakpoint on the `print(total)` line and run to it. What do you see in the Variables panel
for `total`, and what does the program print when you continue?

</Predict>

<TryThis>

- Put a breakpoint on the line `total = total + number` in your VS Code and start the debugger. The
  first stop shows `total` as `0` and `number` as `3`. After each Continue, the values advance.
- Add a line `print(total)` inside the loop in the panel above. It prints `3`, `7`, `12` and then
  the final `12`.

</TryThis>

## Formatting, checking and other editors

The Python extension can mark style problems as you type and reformat a file. The style rules for Python are
PEP 8, which the code on these pages follows. Look at the extension's settings, or add a tool such as
`ruff`, to get that help. It is optional, and your programs run without it.

**IDLE** is a small editor and REPL that comes with Python, so there is nothing more to install. Open it
from the Start menu or the applications folder, choose **File → New File**, write a script and press F5
to run it. See <DocLink doc="lib:idle" />. It is plain, but good enough for the first scripts.

Other popular choices are **PyCharm**, an IDE made for Python, and many general editors with a Python
plug-in. They all do the same jobs: edit, run, debug. Pick one you feel comfortable with.

## Common mistakes

- **Opening a single file instead of a folder.** Imports of your own modules and files you read can then
  fail, because the editor and the terminal are in different folders. Open the folder.
- **The wrong interpreter selected.** The code runs, but modules you installed with pip are missing, or the
  version is not the one you expect. Check the bottom right and use **Python: Select Interpreter**.
- **Expecting the program to run when you press a key.** Nothing runs until you click Run or type the command.
  The editor only helps you write.
- **Forgetting to save.** The terminal runs the file on disk. Unsaved changes, marked by a dot on the tab,
  are not in it yet. Press Ctrl-S (Cmd-S on macOS) before you run, or switch on **File → Auto Save**.

**Takeaway:** an editor colours, checks and runs your code. In VS Code, open your folder, choose the
interpreter with **Python: Select Interpreter**, and run files with the Run button or in the integrated terminal.
The debugger is the step-through for your own programs: set a breakpoint, step over lines and watch the
Variables panel.
