<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

So far you ran a whole program from top to bottom. When you explore data or try out an idea, you often
want something else: run a few lines, look at the result, change something and run again. You know this
from the Python prompt, the <DocLink doc="glossary:repl" /> from the interactive tutorial. A **notebook** is
that idea as a document you can save.

## What a notebook is

A notebook is a file, ending in `.ipynb`, made of **cells**. A cell is either **code** or **text** (notes,
headings, explanations). You run a code cell, and the result appears right under it. Code, results and your
comments stay together in one file, so you can send it to someone who sees what you did. Plots made with
matplotlib show up under the cell too.

The most common program for notebooks is **JupyterLab**, which runs in your web browser. Its older sibling is
called Jupyter Notebook, and VS Code opens `.ipynb` files as well, with the same cells. Install JupyterLab with
pip, in a terminal, and start it:

```bash
python -m pip install jupyterlab
jupyter lab
```

The second command starts a small server on your computer and opens a page in your browser. The page
lists your folders, and a click on **New, Notebook** gives you an empty notebook. Run the current cell
with Shift and Enter.

## The kernel and the last expression

Behind the notebook runs one Python, the **kernel**. It starts when you open the notebook and keeps every
variable you create in memory, until you stop or restart it. Each code cell is sent to this one Python.

A cell also does one thing a script does not: if its **last line is an expression**, the notebook shows
its value under the cell, without `print`. That is the same as typing an expression at the Python prompt.
The panels below behave like three cells of one notebook, because they share a name. Run them from top to
bottom:

<PythonPanel code={examples.cell1} scope="notebook" />

<PythonPanel code={examples.cell2} scope="notebook" />

<PythonPanel code={examples.cell3} scope="notebook" />

The first cell defines the list and shows nothing, as it ends with an assignment. The second adds a
number and ends with `len(scores)`, so it shows `4`. The third shows `16`, the sum of `3`, `1`, `2` and
`10`. The `scores` of the first cell is still there in the second and third: **cells share their
variables**.

## The trap: the order you run them in

The kernel does not read the notebook from top to bottom. It does what you tell it, **in the order you run
the cells**. Run the second cell once more. It shows `5`, because the list already holds one `10` and now
gets another. The cell did not change, but the memory behind it did. Run the third cell again and it shows
`26`.

<Predict code={examples.predict} output={'5\n'}>

Cell one, then cell two twice, written as one program: what does the last line print?

</Predict>

The same trap in other forms:

- **A cell run twice** adds the number twice, as above. In a script, every line runs exactly once.
- **A cell skipped.** If you run the third cell first, in a fresh notebook, it stops with
  `NameError: name 'scores' is not defined`, because the first cell never ran.
- **A cell changed later.** What you see under a cell may come from an older version of the code or an
  older state of the variables. Notebooks do not warn you.

The way out is the menu entry **Restart Kernel and Run All Cells**. It throws away the whole memory and
runs every cell from top to bottom once. Do it before you share a notebook: when it still works, anyone
can run it.

<TryThis>

- Run the three panels in order, then run the second one again. It shows `5`. Run the third and see `26`.
- Run the first panel again, and then the second. The list is new, and the second shows `4` again.
- Reload the page, then run only the third panel. The run stops with the `NameError` above: the
  kernel of this page started empty.

</TryThis>

## Common mistakes

- **Trusting the order on the screen.** A notebook looks like a script, but it is not one. When results look
  strange, restart the kernel and run all cells.
- **Installing a package from a cell.** Prefer the terminal: `python -m pip install` there. Then the
  package lands in the same Python the notebook uses, if you started `jupyter lab` from that Python, see the
  next page about virtual environments.
- **Closing the browser tab and thinking the notebook is gone.** The kernel keeps running in the terminal
  where you started `jupyter lab`. Stop it there with Ctrl and C.
- **Forgetting to save.** The `.ipynb` file holds your cells and their results, so save it like any
  document.

For the next steps in the Python world, read <DocLink doc="tutorial:whatnow" />.

**Takeaway:** A notebook is a file of code and text cells with the output under each one. One kernel keeps
the variables, the last expression of a cell is shown without `print`, and cells run in the order you run
them, not top to bottom. Restart the kernel and run all cells to check that the notebook works. Install it
with `python -m pip install jupyterlab` and start it with `jupyter lab`.
