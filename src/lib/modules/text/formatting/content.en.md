<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

A receipt says "Total: 12.50" in one line and lines up its prices in a neat column in the next.
Both are the same job: take values (a name, a number) and build **output text** from them. This
module shows the tools for it: joining pieces of text, steering `print`, and the **f-string**,
which puts values straight into a sentence and decides how each one looks.

## Joining with + needs text on both sides

You know that `+` joins two strings. It does not join a string and a number:

<PythonPanel code={examples.plus} />

The run stops with `TypeError: can only concatenate str (not "int") to str`. A <DocLink doc="TypeError" /> means a value has the wrong type for the operation, and Python does not
guess how you want the number written. You say it with <DocLink doc="str" />, which turns any
value into text: `"Total: " + str(5)` gives `Total: 5`.

<PythonPanel code={examples.plusFixed} />

That works, but a sentence with three values needs three `str()` calls and many `+`. There is a
shorter way.

## print: separator and ending

`print` already takes several values separated by commas and writes a space between them. Two
**keyword arguments** change that. A keyword argument is passed with its name, `name=value`, after
the other values:

- `sep` is the **separator** written between the values. The default is a space.
- `end` is written after the last value. The default is a newline, which is why every `print`
  starts a new line.

<PythonPanel code={examples.sepEnd} />

The output is `a-b-c`, then `loading...done` on **one** line (the first `print` ends with `...`
instead of a newline), then `xy`: `sep=""` writes nothing between the values. All of `print`'s
options are listed at <DocLink doc="print" />.

## f-strings

An **f-string** is a string with an `f` right before the opening quote. Inside it, anything in
curly braces `{...}` is not text but an **expression**: Python works it out and writes its value
into the text, converted to a string for you.

<PythonPanel code={examples.fstring} />

The output is:

- `Ada is 36`: `{name}` and `{age}` are replaced by the values.
- `next year: 37`: the braces hold any expression, here `age + 1`.
- `{age} is 36`: to get a literal brace, write it twice, `{{` and `}}`. The first `{age}` is plain
  text now, the second is a value.
- `age=36`: `{age=}` writes the expression, an equals sign and its value. It is handy to look at a
  value while you debug. With `{age + 1=}` you get `age + 1=37`.

The f-string is described in <DocLink doc="tutorial:f-strings" /> and defined precisely in <DocLink doc="reference:f-strings" />, and the glossary has <DocLink doc="glossary:f-string" />.
Two older ways to do the same exist, the method `"{} is {}".format(name, age)` and the `%`
operator in `"%s is %d" % (name, age)`. You will meet them in old code. Both give `Ada is 36` here,
but you do not need them.

## Format specs: decimals, width, alignment

After the expression you can put a colon and a **format spec**, a short code for how to write the
value: `{value:spec}`. The full language is in <DocLink doc="lib:format-spec" />. These are the
ones you need most:

- `{3.14159:.2f}` writes `3.14`. `.2f` means a float with two digits after the point (rounded).
- `{'Ada':>8}`, `{'Ada':<8}` and `{'Ada':^8}` fill the value up to a **width** of 8 characters
  with spaces: `>` pushes it to the right, `<` to the left, `^` into the middle. This works for
  strings and for numbers, but numbers default to the right and strings to the left.
- `{1234567:,}` writes `1,234,567`: a comma as the thousands separator.
- `{7:05d}` writes `00007`: `d` is a whole number, `5` its width, and the `0` fills the free places
  with zeros instead of spaces.
- `{0.256:.1%}` writes `25.6%`: `%` multiplies by 100 and adds the percent sign, and `.1` gives one
  decimal.

<PythonPanel code={examples.specs} />

The output, line by line, is `3.14`, then `[     Ada][Ada     ][  Ada   ]`, then
`[      42][42      ][   42   ]`, then `1,234,567`, then `00007`, then `25.6%`. The brackets only show
where the field begins and ends. When the value is wider than the width, nothing is cut off.

The parts combine, in this order: width, then `,`, then `.2f`. So `{1234.5:>10,.2f}` is a float with
a thousands comma and two decimals, right-aligned in 10 places.

## A receipt in columns

Now put it together: five rows of one item at 399.50, with a header and a sum. The loop
`for qty in range(1, 6)` counts the quantity, `total += line` adds up the amounts, and the same width is used
in the header and in every row, so the columns line up.

<PythonPanel code={examples.receipt} />

The output is a table whose last two rows are `  5  399.50  1,997.50` and
`        Sum  5,992.50`: the amounts have two decimals and a thousands comma, and all numbers end
at the same place. In the header, `{'Qty':>3}` right-aligns a string the same way as a number.

<Predict code={examples.predict} output={'\x20\x20\x2012!3.1!1,000,000\n009\n50%\n'}>

Three lines, each with format specs you have seen. What does each one print? Count the spaces in
the first.

</Predict>

<TryThis>

- In the receipt panel, change `{price:>7.2f}` to `{price:>7.1f}`. The price column now shows
  `399.5`, with one decimal.
- Change `{qty:>3}` in the loop (not the header) to `{qty:03d}`. The first row now begins with
  `001`.
- Change the first line to `price = 1.5` and look at the sum. It is `22.50`, the amounts of 1.5,
  3.0, 4.5, 6.0 and 7.5.

</TryThis>

## Common mistakes

- **Forgetting the `f`.** `print("{name}")` is an ordinary string and prints `{name}` unchanged.
- **Joining text and a number with `+`.** `"Age: " + 36` gives
  `TypeError: can only concatenate str (not "int") to str`. Use `str(36)` or an f-string.
- **The wrong type letter.** `{2.5:d}` stops with
  `ValueError: Unknown format code 'd' for object of type 'float'`: `d` is for whole numbers, `f`
  for floats. It is a <DocLink doc="ValueError" />: the type is fine, the value does not suit.
  The other way round works: `{2:.2f}` writes `2.00`.
- **Calculating with a formatted result.** `f"{2.5:.2f}"` is a string, not a number. Format only
  at the very end, when you print.
- **Forgetting that `end` is replaced.** `print("a", end="")` does not start a new line, so the
  next output continues on the same line.

**Takeaway:** `+` joins only strings, so numbers need `str()`, and an f-string `f"{value}"` does it
for you with any expression inside the braces. `print(..., sep=..., end=...)` changes what goes
between values and after the last one. After a colon the format spec shapes the value: `.2f`
decimals, `>8` `<8` `^8` width and alignment, `,` thousands, `05d` zero padding, `.1%` percent.
