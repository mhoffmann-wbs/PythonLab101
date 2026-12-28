<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Think of a recipe: "boil water, add the tea bag, wait three minutes." Each line says one small thing to
do, and you do the lines in order. A **program** is the same for a computer: a list of
**instructions** that the computer carries out one after the other.

A computer is fast and never tires, but it has no common sense. It does exactly what the
instructions say, nothing more and nothing less. If a recipe says "add salt", you know roughly how
much. A computer needs the exact amount. That is why instructions for a computer must be **precise**: one
meaning, no room for guessing.

## Input, processing, output

Most programs, small or large, do three things:

1. They take in **input**: the data they start from, such as numbers, text, a click or a file.
2. They do **processing**: they calculate, compare or rearrange the data.
3. They produce **output**: something you can see or use, such as text on the screen.

A calculator app is a small example. The keys you press are the input, the arithmetic is the
processing, and the number on the display is the output.

## Python and source code

Computers don't understand English. Instructions have to be written in a **programming language**, a
language with strict rules that is designed to be exact. This course uses **Python**, one of the
most widely used programming languages. Its instructions are short and read a bit like English.

The text of a program is called its **source code**, or just **code**. Here is a small program in
Python. Its comments (lines starting with `#`) say which part is the input, the processing and the
output; its two instructions use <DocLink doc="print" />:

<PythonPanel code={examples.time} />

Press **Run in browser**. To **run** a program means to have the computer carry out its
instructions, from the first line to the last. Here that gives two lines of output: `Minutes in a week: 10080` and
`Seconds in a day: 86400`. The computer did the multiplication; you only had to say precisely what
to calculate. Python writes multiplication as `*`.

<Predict code={examples.predict} output={'5 + 5 = 10\n5 + 5\n'}>

Both lines contain `5 + 5`. What does this program print?

</Predict>

The computer does what you wrote, not what you meant. Text in quotes is printed as it is; a
calculation outside quotes is worked out first.

<TryThis>

- Change `7` to `14` and run the program. How many minutes are there in two weeks?
- Add a third instruction that prints how many hours there are in a week. What do you multiply?

</TryThis>

## Common mistakes

- **Expecting the computer to guess.** Python is strict about spelling and capitals: `Print("Hi")`
  is not `print("Hi")`. Python stops with `NameError: name 'Print' is not defined. Did you mean:
'print'?`. The suggestion helps, but the fix is yours to make.
- **Mixing up the order.** Instructions run from top to bottom. A line can only use what an earlier
  line has already done.

**Takeaway:** a program is a list of precise instructions that the computer runs in order. Most take
input, process it and give output. Python is the language we write them in, and the text is the
source code.
