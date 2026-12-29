<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Until now every program ran in a panel on this page. That is handy, but real programs run on your own
computer, and for that the computer needs an **interpreter**: the program that reads your Python code
and carries it out. You met it in the first chapter. Python is free, and you get it from one place, the
official website, python.org. This page installs it and checks that it works.

## A terminal, commands and PATH

Three words come up all the time from here on.

- A **terminal** is a window where you type **commands** to the computer instead of clicking. You type a
  line, press Enter, and the computer answers with text. On Windows you find it by searching for
  "Terminal" or "PowerShell" in the Start menu, on macOS it is the app "Terminal", and on Linux you
  usually press Ctrl-Alt-T.
- A **command** is a line such as `python --version`. The first word is the name of a program, the
  rest are extra information for it, here the option `--version`.
- When you type a program's name, the computer looks for it in a list of folders called the **PATH**.
  If the folder with Python is on that list, typing `python` works anywhere. If it is not, the terminal
  says it does not know the command.

## Installing

Download the installer for your system from python.org, in the "Downloads" section. Pick a version
of 3.14 or newer.

**Windows.** Run the installer. On its first screen, tick the box **Add python.exe to PATH** before you
continue. That puts Python on the PATH, so the terminal finds it. The installer also adds the
**`py` launcher**, a small program named `py` that starts an installed Python. Windows may also offer
Python through the Microsoft Store. That works too; the commands below are the same.

**macOS.** Run the installer package from python.org and click through it. On a Mac the command is
`python3`, not `python`.

**Linux.** Python is usually installed already. If it is not, install it with your package manager, for
example `sudo apt install python3` on Debian and Ubuntu. The command is `python3`.

The details differ a little between versions, so the setup guides are worth keeping at
hand: <DocLink doc="using:windows" />, <DocLink doc="using:mac" /> and <DocLink doc="using:unix" />.
The overview is <DocLink doc="using" />.

## Checking the installation

Open a **new** terminal (one that was open during the installation does not know about the changes) and
ask Python for its version. Use the line that fits your system:

```bash
python --version
python3 --version
py --version
```

Windows users type the first or the third line, macOS and Linux users the second. The answer is one line,
such as `Python 3.14.0`, with the numbers of the version you installed. If you see a version of 3.14
or newer, you are done.

If the terminal says that the command is not found, either Python is not on the PATH (on Windows,
run the installer again and tick the box) or the terminal was opened before the installation. Try
the other two names as well. Some systems know only one of them.

You can also ask Python from inside a program. The module <DocLink doc="lib:sys" /> holds facts about
the running interpreter, and `sys.version_info` is a tuple whose first two items are the major and the
minor number. This panel runs in your browser, and its answer shows which version this page uses:

<PythonPanel code={examples.version} />

It prints `(3, 14)`. On your computer the same program prints the version you installed. There is
also `sys.version`, a long text with the build details, see <DocLink doc="sys.version" />. Its text
differs between installations, so rely on `version_info` when a program needs the version.

<Predict code={examples.version} output={'(3, 14)\n'}>

The panel slices the first two items of `sys.version_info`. What
does it print?

</Predict>

<TryThis>

- Open a terminal on your computer and run the version command for your system. Write down the answer.
- Change the panel to `print(sys.version_info[0])`. It prints only the major number, `3`.

</TryThis>

## Common mistakes

- **Not ticking "Add python.exe to PATH" on Windows.** The installer works, but the terminal does not
  find `python`. Run the installer again and tick the box, or use `py`.
- **Using the wrong name.** On macOS and most Linux systems `python` may not exist while `python3` does.
  On Windows `python3` may open the Microsoft Store. When a name fails, try the others.
- **Checking in an old terminal.** A terminal that was open during the installation keeps its old PATH.
  Close it and open a new one.
- **Typing `python --version` into a Python panel.** It is a command for the terminal. Inside Python it is
  a `SyntaxError`.

**Takeaway:** Python comes from python.org. A terminal is where you type commands, and the PATH is the
list of folders it searches for programs. Check the installation with `python --version`, `python3 --version`
or `py --version`, and look for 3.14 or newer.
