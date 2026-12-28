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

You keep a folder of daily logs, one small file per day with the number of steps you walked. To
add them up, a program has to say **where** each file is. The standard library module `pathlib`
(see <DocLink doc="lib:pathlib" />) is made for this: it describes locations, and it reads, writes
and lists files in them. You load it as in the previous modules, with `from pathlib import Path`.

## What a path is

A **path** names where a file lives: the folders it sits in, from the outside in, and then its
name, as in `logs/monday.txt` (the file `monday.txt` in the folder `logs`). A folder inside a
folder just adds one more name in front. There are two kinds:

- A **relative** path starts from the folder the program runs in, its **working directory**.
  `logs/monday.txt` means "the folder `logs` next to me, then `monday.txt`". In the Python panels
  below, that is the folder shown above the code.
- An **absolute** path starts at the very top of the computer's file system and names every
  folder on the way. It only works on the computer it was written for.

The examples here use relative paths only, so they work wherever you run them.

`Path("logs/monday.txt")` makes a **Path**, a value of its own that stands for such a location. It
is an object, like the dates of the previous chapter, with attributes and methods. Creating a
Path does not touch the disk: the file does not have to exist.

## Joining and taking apart

The `/` operator joins a Path and a piece of text into a longer Path:
`Path("logs") / "monday.txt"`. It uses the separator your operating system wants, so the same
program works on Windows, macOS and Linux. Typing `"/"` or `"\\"` into text by hand does not.
Printing a Path shows the path, and `repr` shows the type. The panels here run on a Linux-like
system, where the type is `PosixPath`; on Windows you would see `WindowsPath`.

These attributes take a path apart (see <DocLink doc="pathlib.PurePath.name" />,
then <DocLink doc="pathlib.PurePath.stem" /> and <DocLink doc="pathlib.PurePath.suffix" />):

- `.name` is the last part, with its ending: `monday.txt`.
- `.stem` is the name without the ending: `monday`.
- `.suffix` is the ending, with its dot: `.txt`.
- `.parent` is the path without the last part: `logs`.

<PythonPanel code={examples.parts} />

The output is `logs/monday.txt`, then `PosixPath('logs/monday.txt')`, then `monday.txt`, then
`monday .txt` and last `logs`.

## Asking, reading and writing

A few methods work with the real file system. The panels start with a folder `logs` that is shown
above the code.

- `.exists()` is `True` if something lives at that path (<DocLink doc="pathlib.Path.exists" />),
  `.is_file()` if it is a file and `.is_dir()` if it is a folder.
- `.read_text(encoding="utf-8")` returns the whole content of a file as one string
  (<DocLink doc="pathlib.Path.read_text" />).
- `.write_text(text, encoding="utf-8")` writes the text and returns how many characters it wrote
  (<DocLink doc="pathlib.Path.write_text" />). It **replaces** the file if it exists and makes it
  if it does not.

Together they do what `with open(...)` did in the previous modules, in one line each. For
reading or writing a whole file, they are the shorter choice. `with open(...)` remains the way to
go through a file line by line.

<PythonPanel code={examples.readwrite} files={files.steps} />

The first line prints `True True`: `logs` exists and is a folder. Then the content of Monday,
`4200`, then `False`, because there is no Friday yet. `write_text` returns `5` (four digits and
the newline), the last line prints `True`, and the panel lists `logs/friday.txt` as a file the
program wrote.

## Folders and lists of files

`folder.iterdir()` gives the paths inside a folder (<DocLink doc="pathlib.Path.iterdir" />).
`folder.glob("*.txt")` gives only those that match a pattern, where `*` stands for any text
(<DocLink doc="pathlib.Path.glob" />). Python does not promise an order for either, so wrap them
in <DocLink doc="sorted" />, which gives a list in a fixed order. Paths that start the same way
sort by name.

`open()` accepts a Path as well, so everything from the file modules works with the paths you
build.

<PythonPanel code={examples.listing} files={files.steps} />

The loop prints `logs/monday.txt`, `logs/notes.md` and `logs/tuesday.txt`, one per line. The list
with `glob` has only the two `.txt` files, as `PosixPath` values, and the last line prints
`4200`.

To make a folder, call `.mkdir()` (<DocLink doc="pathlib.Path.mkdir" />). With
`exist_ok=True` it does nothing if the folder is already there. Add `parents=True` to create
missing folders on the way too.

<PythonPanel code={examples.mkdir} />

The folder `reports` is made once, the second call changes nothing, and the program prints
`reports/week.txt`.

## Step through it

Press → or **Play** to add up the steps of all `.txt` files in `logs`.

<StepPlayer spec={specs.total} trace={traces.traces.total} />

Watch these steps:

- `Path("logs").glob("*.txt")` finds `monday.txt` and `tuesday.txt`; `notes.md` does not match.
  `sorted` puts them in order.
- In each round, `path` points at a **Path object** in memory, shown as `PosixPath('logs/…')`.
  The file name is inside the object. The content only comes into the program when
  `read_text` returns it as text.
- `text` is `'4200\n'`, a string with a newline at the end. `int(text)` ignores the whitespace
  around the digits, so `total` becomes `4200`, then `10300`.
- After the second round the loop ends and `print(total)` shows `10300`.

<Predict code={examples.predict} files={files.steps} output={"['notes']\n3\n"}>

The folder has `monday.txt`, `tuesday.txt` and `notes.md`. What do the two prints show: the list
of stems of the `.md` files, and the number of paths that `glob("*")` finds?

</Predict>

<TryThis>

- Click **Edit code** in the step-through and change `"*.txt"` to `"*"`. The loop now also reads
  `notes.md`, and `int("Rain on Tuesday.\n")` stops with a `ValueError`.
- Change `"*.txt"` to `"t*"`. Only `tuesday.txt` matches and the total is `6100`.

</TryThis>

## Common mistakes

- **Building paths by gluing text.** `"logs" + "/" + "monday.txt"` works only with the right
  separator, and `"logs" / "monday.txt"` stops with
  `TypeError: unsupported operand type(s) for /: 'str' and 'str'`. Start with a Path:
  `Path("logs") / "monday.txt"`.
- **Relying on the listing order.** `iterdir()` and `glob()` can return files in any order, and
  the order can differ between computers. Use `sorted(...)` whenever the order matters.
- **A relative path from another folder.** A program that runs somewhere else has another
  working directory, so `Path("logs/monday.txt").read_text(...)` stops with
  a <DocLink doc="FileNotFoundError" />. Check the folder the program runs in.
- **Reading a folder.** `Path("logs").read_text(encoding="utf-8")` stops with `IsADirectoryError`:
  a folder has no text. Use `iterdir()` or `glob()` for a folder.
- **Making a folder that is already there.** The second `Path("logs").mkdir()` stops with
  `FileExistsError`. Write `mkdir(exist_ok=True)`.

**Takeaway:** A `Path` names where a file lives, and `/` joins folders and names on any system.
`.name`, `.stem`, `.suffix` and `.parent` take it apart, `.read_text` and `.write_text` read and
replace a whole file, `.mkdir(exist_ok=True)` makes a folder, and `sorted(folder.glob("*.txt"))`
lists files in a fixed order.
