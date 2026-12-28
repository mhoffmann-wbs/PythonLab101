<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Everything a program works with is a **value**: a number, a piece of text, a yes or a no. When you
write a value straight into your code, as in `42` or `"Tea"`, that written form is called a
**literal**. Python reads the literal and makes the value from it.

Every value has a **type** that says what kind of value it is and what you can do with it. Python
has these basic types:

| Literal          | Type       | What it is                    |
| ---------------- | ---------- | ----------------------------- |
| `42`, `-7`       | `int`      | a whole number (an integer)   |
| `3.5`, `7.0`     | `float`    | a number with a decimal point |
| `"Tea"`, `'Tea'` | `str`      | text (a string)               |
| `True`, `False`  | `bool`     | a yes or a no (a boolean)     |
| `None`           | `NoneType` | "no value here"               |

The built-in function <DocLink doc="type" /> tells you the type of a value. Run the panel: the first
five lines print the type of one literal each.

<PythonPanel code={examples.kinds} />

`<class 'int'>` means: the type is `int`. The reference lists all literals
under <DocLink doc="reference:literals" />.

## Numbers: int and float

`7` and `7.0` are the same number for a mathematician, but not for Python. `7` is an `int`; as soon
as a decimal point is there, the value is a `float`, even if nothing follows the point. A float
always prints with its decimal point: `print(7.0)` shows `7.0`. Python uses a point, never a comma:
`3.5`, not `3,5`.

## Text: str

A string sits between quotes. Single and double quotes are equivalent, so `'Tea'` and `"Tea"` are
the same value. Having both is useful when the text itself contains a quote: `'She said "hi"'` needs
no extra work, which is what line 7 of the panel does.

A **backslash** `\` inside a string starts an **escape sequence**, a special character that is hard
to type:

- `\n` is a line break, so `"Tea\nCoffee"` prints on two lines (line 6).
- `\"` is a double quote that doesn't end the string, as in line 8. Both lines print the same.

Three quotes in a row, `"""`, start a **triple-quoted string**, which may run over several lines.
The line break in the code is part of the text (lines 9 and 10).

A number in quotes is **not** a number. `"42"` is a `str`: two characters, a `4` and a `2`. The
quotes decide the type, as line 3 shows.

## True, False and None

`True` and `False` are the two values of type `bool`. They are written with a capital first letter
and without quotes. `None` is a value of its own that means "nothing here yet" or "no result". It is
the only value of the type `NoneType`.

<Predict code={examples.predict} output={"<class 'str'>\n<class 'bool'>\n"}>

One of the two values is text that happens to spell a word, the other is a real `bool`. What do the
two lines print?

</Predict>

<TryThis>

- Add `print(type(-5))` and `print(type(2.0))`. A minus sign doesn't change the type of a number.
- Add `print("a\\b")`. Python needs two backslashes to print one, because one backslash starts an
  escape sequence.
- Change `42` in the first line to `42.0`, then to `"42"`, and watch the type change.

</TryThis>

## Common mistakes

- **Forgetting the quotes.** `print(Hello)` stops with `NameError: name 'Hello' is not defined`:
  without quotes Python reads `Hello` as a name, not as text.
- **A different capital letter.** `true` is not `True`. Python stops with
  `NameError: name 'true' is not defined. Did you mean: 'True'?`.
- **A quote inside the same kind of quotes.** In the panel below, the string ends at the second `'`,
  and Python stops with `SyntaxError: unterminated string literal (detected at line 1)`. Use double
  quotes around the text (`"It's"`), or write `\'`.

<PythonPanel code={examples.quotes} />

**Takeaway:** a literal is a value written in the code. Its type decides what it is: `7` is an `int`,
`7.0` a `float`, `"7"` a `str`, `True` a `bool` and `None` means no value. `type()` shows the type.
