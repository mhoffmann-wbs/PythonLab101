<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
</script>

A program with a few hundred lines in one file is hard to find your way around. You already know how to
split it into **modules**, one `.py` file each. When there are many modules, you put the ones that belong
together in a folder. A folder of modules is called a **package**, and the dotted names you
know from `os.path` or `datetime.date` are how you reach into one.
The idea is described in <DocLink doc="tutorial:packages" />.

## A folder with an `__init__.py`

A **package** is a folder that holds modules and a file named `__init__.py`. The panels on this page
start with a small package called `shop`. The files above the code show the folder, with the
folder name in front of each file name:

- `shop/__init__.py` has one line, `print("shop is loading")`.
- `shop/prices.py` defines `net_price(gross, rate=0.19)`, which takes a price with tax and returns the
  price without it, rounded to two decimals.
- `shop/stock.py` has a dictionary `items` of how many pieces are left, and `in_stock(name)`, which
  tells whether there is at least one.

Your program, `main.py`, is the code in the panel. It sits next to the `shop` folder. Run this one:

<PythonPanel code={examples.dotted} files={files.shop} />

It prints three lines: `shop is loading`, `start` and `10.0`. Notice the order. The
`__init__.py` file **runs the first time** anything from the package is imported, so
`shop is loading` comes out before `start`, in the line `import shop.prices`. After that, `shop` is
already loaded, and importing more of it does not run `__init__.py` again.

## Dotted names

In `import shop.prices`, the dot means "the module `prices` inside the package `shop`". The statement
makes the name `shop` available, and you reach the function through it: `shop.prices.net_price`. Python
searches for the package in the folder of your program first. You already know `from … import` for single
modules, and it works the same way with dotted names:

<PythonPanel code={examples.fromImport} files={files.shop} />

- `from shop.prices import net_price` takes one name out of the module `shop.prices`, so you call
  `net_price(23.8)` without any prefix. It prints `shop is loading` first, as this is the first import
  from the package, and later `20.0`.
- `from shop import stock` takes the module `stock` out of the package `shop`, so you write
  `stock.in_stock("mug")`. It prints `False`, because there are no mugs left.

So after `from … import`, a name can be a function, a variable or a whole module. What follows
`import` is what you get, and what comes before is where Python looks for it.

<Predict code={examples.predict} files={files.shop} output={'shop is loading\nready\nTrue 5.0\n'}>

What does this program print, and in which order? Count how often `shop is loading` appears.

</Predict>

<TryThis>

- In the first panel, change `import shop.prices` to `import shop` and run it. The run stops with
  `AttributeError: module 'shop' has no attribute 'prices'`: importing the package does not load its modules,
  only the `__init__.py`.
- In the same panel, change the last line to `print(prices.net_price(11.9))`. Now it stops with
  `NameError: name 'prices' is not defined`, because `import shop.prices` makes only `shop` known.

</TryThis>

## Packages from other people

Most Python programs use code that other people wrote. Thousands of packages are shared on the
**Python Package Index**, called **PyPI** (at pypi.org). The tool that fetches a package from there and
puts it where Python finds it is **pip**. You run pip in a **terminal**, a window where you type
commands to your computer, not inside a Python program. It is not a Python statement: typing it into a
program or into a panel on this page is an error. This is what a terminal session looks like, with
`requests`, a well-known package for talking to websites:

```bash
python -m pip install requests
python -m pip list
```

The first line downloads `requests` and the packages it needs, and installs them. The second lists
everything installed. These lines are **not** run by this page. They are commands for the terminal on
your own computer, and a later chapter, "On your computer", shows how to open one. After the
installation, `import requests` works in your programs, like an import of a standard library module. The
guide <DocLink doc="installing" /> describes pip in full.

`python -m pip` means "run the module `pip` with this Python". It makes sure the package is
installed for the same Python you use to run your programs.

## requirements.txt

A project that needs several packages lists them in a text file, by convention called
`requirements.txt`, one per line:

```text
requests
rich
```

Anyone gets the same set with `python -m pip install -r requirements.txt` in the terminal. You can also name
a version, for example `requests==2.32.3`, when the program needs exactly that one.

One more word: different projects may need different versions of the same package, so each project can
get its own **virtual environment**, a private folder of installed packages.
The tutorial page <DocLink doc="tutorial:venv" /> describes it, and a later chapter shows it on your computer.

## Common mistakes

- **Forgetting that `__init__.py` runs.** Code in it, such as a `print`, runs once on the first import of
  anything in the package. Keep it small, or empty.
- **Expecting `import shop` to give you `shop.prices`.** A submodule is loaded only when something
  imports it: `import shop.prices` or `from shop import prices`.
- **Typing `pip install requests` into Python.** It is a command for the terminal, not Python code.
  Inside Python the same line is a `SyntaxError`.
- **Naming your own file like a package you use.** A file `requests.py` next to your program is found
  before the installed `requests`, and `import requests` gets your file instead.

**Takeaway:** A package is a folder of modules with an `__init__.py`, which runs on the first import.
`import shop.prices` gives you `shop.prices.net_price`; `from shop import stock` gives you the module
`stock`. Other people's packages come from PyPI: `python -m pip install name` in a terminal, a list of
them in `requirements.txt`, and a virtual environment per project.
