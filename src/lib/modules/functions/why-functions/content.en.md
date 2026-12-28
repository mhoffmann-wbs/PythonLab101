<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

You have already used functions: `print("hi")` is a **call** of the function `print`. Someone wrote
the instructions for printing once, gave them the name `print`, and now every program can run them
with one word. In this chapter you write such named blocks yourself.

## The same lines again and again

Say a program prints a shopping list and wants a line between the parts. Without a function, you
write that line out every time it is needed, and if you later want a different line, you change it
in every place. A **function** is a block of code with a name: you write the lines once and run them
whenever you like by using the name.

A function is created with a `def` statement (short for "define"). A line that starts with `def`,
the name, `()` and a colon `:` is followed by the **body**: the lines that belong to the function,
indented by four spaces. The Python reference describes it under function
definitions: <DocLink doc="reference:def" />.

<PythonPanel code={examples.list} />

The output has the line between the parts, twice. What happens in this program:

- `def separator():` creates the function and lets the name `separator` point to it. **Defining a
  function runs nothing.** Python only remembers the body for later.
- `separator()` is a **call**: the name followed by parentheses. Only now do the lines of the body
  run. When the body is done, the program goes on with the line after the call.

So a function does three useful things. It saves you from **repeating** yourself, and the change to
a separator happens in one place. It gives a group of lines a **name** that says what it does, so
`separator()` reads better than a `print` of dashes. And it lets you **split** a long program into
small steps, each of which you can understand, test and **reuse** on its own. <DocLink doc="tutorial:functions" />
walks through the basics in the official tutorial.

<Predict code={examples.predict} output={'Start\nHello!\nHello!\n'}>

The function `hello` is defined once and called twice. What does the program print, and in which
order?

</Predict>

<TryThis>

- In the panel above, change the dashes in `separator` to `"========"` and run it again. How many
  places did you have to change?
- Add a third `separator()` call at the end of the program.
- Delete the two `separator()` lines in the middle and run again. The function is defined, but
  nothing calls it. What is missing in the output?

</TryThis>

## Common mistakes

- **Forgetting the parentheses.** `separator` alone is only the name of the function; it runs
  nothing. The call needs `()`: `separator()`.
- **Calling before defining.** Python runs top to bottom, and the name exists only after the `def`
  has run. A call above the `def` stops with `NameError: name 'greet' is not defined`.
- **A body that isn't indented.** The lines of the function must be indented. Otherwise Python stops
  with `IndentationError: expected an indented block after function definition on line 1`.

**Takeaway:** A function is a named block of code. `def name():` and an indented body define it
without running anything; `name()` calls it and runs the body, as often as you like. Functions save
repetition, give steps a name and split a program into parts.
