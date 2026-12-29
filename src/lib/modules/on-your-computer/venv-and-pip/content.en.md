<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
</script>

You met pip and the idea of a virtual environment in the chapter about packages. Now you set them up on your
own computer. The commands on this page are for a **terminal**. This page does not run them, and typing them
into a panel is an error.

## Why one environment per project

Imagine two projects. The old one needs version 1 of a package, the new one needs version 2. If both share one
Python, installing version 2 breaks the old project. A **virtual environment** solves this: it is a folder
with its own copy of the Python commands and its own place for installed packages. What you install in it stays
in it, and other projects do not see it. The tutorial <DocLink doc="tutorial:venv" /> describes the idea, and
the standard library module <DocLink doc="lib:venv" /> creates the folder.

## Create and switch on

Open a terminal in your project folder and create an environment named `.venv`, the usual name:

```bash
python -m venv .venv
```

`python -m venv` means "run the module `venv` with this Python", the `-m` you know from `python -m pip`
(<DocLink doc="using:option-m" />). The folder `.venv` appears in your project. Creating it does not change
your terminal yet: you have to **activate** the environment.

```bash
# macOS and Linux
source .venv/bin/activate

# Windows
.venv\Scripts\activate
```

The prompt now starts with `(.venv)`, which tells you that the environment is on. From now on, `python` and
`pip` in this terminal are the ones of the environment. When you are done, switch it off:

```bash
deactivate
```

The `(.venv)` disappears. A new terminal window starts without any environment, so activate it again each
time you come back to the project.

## Install and list

With the environment on, install packages as before, and look at what is there:

```bash
python -m pip install requests rich
python -m pip list
```

The list is short in a fresh environment: pip itself and what you installed, with the packages they need.
Python inside the environment knows `sys.prefix`, the place it lives in (<DocLink doc="sys.prefix" />), which is
the `.venv` folder while the environment is on.

## Share the list, not the folder

To give someone else the same packages, write the list into a file:

```bash
python -m pip freeze > requirements.txt
```

`pip freeze` prints every installed package with its exact version, such as `requests==2.32.3`, and
`>` sends the text into the file instead of the screen. The other person creates their own environment and
installs from your file:

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

The file is plain text, so a program can read it. This panel has a `requirements.txt` with three
lines and prints the package names, with the version after `==` cut off:

<PythonPanel code={examples.names} files={files.project} />

It prints `requests`, `rich` and `numpy`, one per line. `split("==")` cuts a line at the two equals signs, and
index `0` is the part before them.

<Predict code={examples.predict} output={'rich 13.9.4\n'}>

What does this program print? Think about what `split("==")` returns and how the two names get their values.

</Predict>

<TryThis>

- In the panel, print the part after the `==` instead: change `[0]` to `[1]`. Each line shows a version.
- Add a line `pandas` without a version to the `requirements.txt` file of the panel. What does the program
  print for it, and why? (It stops with an `IndexError`: there is no part after a `==`.)

</TryThis>

## Do not commit the folder

The `.venv` folder is big and tied to your computer, so it does not belong in a shared project, nor in a
version control system such as git. Share **`requirements.txt`** instead: it is small and anyone can rebuild
the environment from it. If you use git, put the line `.venv/` into a file named `.gitignore`.

## VS Code and the environment

VS Code has to know which Python runs your files. Open the command palette (Ctrl or Cmd, Shift and P), choose
**Python: Select Interpreter** and pick the one in your `.venv` folder. New terminals in VS Code then activate
it for you, and a notebook can use it as its kernel.

## Common mistakes

- **Installing without the environment on.** No `(.venv)` in the prompt means pip installs into the Python of
  your whole computer. Activate first, then install.
- **Typing `pip install` instead of `python -m pip install`.** With several Pythons, plain `pip` may belong
  to another one. The `python -m` form uses the Python you mean.
- **Copying the `.venv` folder to another computer.** It does not work there. Copy `requirements.txt` and
  create a new environment.
- **Forgetting `pip freeze` after installing something new.** The file then lacks the package, and the other
  person gets an `ImportError`.

The guide <DocLink doc="installing" /> covers pip and environments in more detail, and the glossary
entry <DocLink doc="glossary:virtual-environment" /> gives the short definition.

**Takeaway:** A virtual environment is a private folder of packages for one project. Create it with
`python -m venv .venv`, activate it with `source .venv/bin/activate` (Windows: `.venv\Scripts\activate`),
install with `python -m pip install`, and switch it off with `deactivate`. Share `requirements.txt`, made by
`python -m pip freeze > requirements.txt`, not the `.venv` folder.
