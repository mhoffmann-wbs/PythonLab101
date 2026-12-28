<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import specs from './traces.ts';
	import traces from './traces.generated.json';
</script>

People type messily. Someone asked "Continue?" answers `yes`, `Yes`, `YES` or ` yes` with stray
spaces, and a program that compares the answer with `"yes"` says no to three of the four. Before
you compare, you clean the text up: make it all lowercase, cut off the spaces. Python can do both
for you, with a **method**: a function that belongs to a value and is called with a dot after it.
`name.upper()` means "ask the string in `name` for its upper-case version". Methods are described in <DocLink doc="types:str-methods" />. A method works like `len()` or `print()`, with one difference:
the value it belongs to stands in front, before the dot, and the parentheses hold only the extra
information.

## Changing case and cutting spaces

<PythonPanel code={examples.case} />

The first line prints `ADA LOVELACE ada lovelace`. <DocLink doc="str.upper" /> makes every letter
a capital, <DocLink doc="str.lower" /> makes every letter small. `title()` gives every word a capital
first letter and small letters after it, `Ada Lovelace`. `capitalize()` does that only for the
very first letter of the whole text, `Ada lovelace`. The last line prints `ada LOVELACE`, which
is the key point of this module: **a method never changes the string it is called on.** Strings
cannot be changed at all (they are <DocLink doc="glossary:immutable" />). A method builds a **new**
string and gives it back, and the old one stays as it was.

So `name.upper()` alone on a line does nothing you can see: the new string is made and thrown away.
You have to keep the result, either by giving it a name (`shout = name.upper()`) or by using it
right away (`print(name.upper())`). To change what `name` means, assign the result back:
`name = name.upper()`.

Cutting spaces works the same way. <DocLink doc="str.strip" /> returns a copy without the
whitespace (spaces, tabs and line breaks) at the start and at the end. `lstrip()` cuts only the left
end, `rstrip()` only the right end. Whitespace in the middle stays. Given characters in the
parentheses, `strip` cuts those instead of whitespace.

<PythonPanel code={examples.trim} />

The first line prints `'hello' 'hello \n' '  hello'`: `strip` cut both ends, `lstrip` only the
left, `rstrip` only the right, including the line break `\n`. `strip("-")` turns `--hi--` into `hi`,
and <DocLink doc="str.replace" /> swaps every occurrence of the first string for the second: with
an empty second string, `a-b-c` becomes `abc`.

## Search and count

Four more methods ask questions about a text and return numbers or `True`/`False`:

- `text.find("an")` gives the **position** where the piece first starts (counting from `0`), or
  `-1` when it is not there. See <DocLink doc="str.find" />.
- `text.index("an")` does the same, but stops with an error when the piece is missing.
- `text.count("an")` counts how often it occurs, without overlaps (<DocLink doc="str.count" />).
- `text.startswith("ban")` and `text.endswith("bread")` give `True` or `False`
  (<DocLink doc="str.startswith" />).

<PythonPanel code={examples.search} />

The output is `1 -1`, then `2 4`, then `True True`, then `7`. `"an"` first starts at position `1` of
`banana bread` and `"x"` is not there, so `find` gives `-1`. `"an"` occurs twice and `"a"` four times.

## Cleaning up an answer

This is the cleaning job from the start. The panel reads an email address as someone might type
it, with spaces and capitals, then tidies it, checks the ending and swaps a word:

<PythonPanel code={examples.email} />

Type `  Ada@Example.COM  ` (with the spaces) when it asks. The program prints
`'ada@example.com'` (`repr` shows the quotes, so you can see that no space is left), then `True`,
then `ada@demo.com`. In `email.strip().lower()` two methods are **chained**: `strip()` gives a new
string, and `.lower()` is called on that one. You read a chain from left to right. And
`email = email.strip().lower()` assigns the result back to the same name, which is the usual way
to "change" a string.

## Memory step-through

Press → or **Play**. The answer typed is `'  Yes '` (two spaces before and one after). Watch which
names point to which strings.

<StepPlayer spec={specs.clean} trace={traces.traces.clean} />

- After `raw = input("Continue? ")` there is one string, `'  Yes '`.
- `shout = raw.upper()` makes a **second** string, `'  YES '`. `raw` still points to the old one,
  `'  Yes '`.
- `raw.lower()` on its own line makes a third string, `'  yes '`, and nothing points to it. It is
  gone again before the next step, and `print(repr(raw))` shows that `raw` is still `'  Yes '`.
- `raw.strip().lower()` makes two new strings, `'Yes'` and then `'yes'`. Only the last one gets
  the name `clean`. The middle one has no name and disappears.

<Predict code={examples.predict} output={"4\nMiSSiSSippi\n8 -1\n"}>

Three lines work on `word`. What does each `print` show? Be careful with capitals: does it matter
for `find`?

</Predict>

<TryThis>

- In the step-through, click **Edit code** and change `raw.lower()` to `raw = raw.lower()`. Step
  through again: `raw` now points to a new string, `'  yes '`, and the first print shows
  `'  yes '`.
- In the first panel, add `name.upper()` as a last line on its own. The output does not change:
  the new string is made and thrown away.

</TryThis>

## Common mistakes

- **Calling a method and not keeping the result.** `name.upper()` on a line of its own changes
  nothing. Write `name = name.upper()` or `print(name.upper())`.
- **Forgetting the parentheses.** `name.upper` without `()` is not an error but does not do the
  job either: `print(name.upper)` prints a line that contains `built-in method upper`: the method itself,
  not its result.
- **Using `find` result as true or false.** `find` gives `-1` for "not found" and `0` for "found
  at the very start", and `-1` counts as true in an `if`. Compare: `if text.find("x") != -1:`.
- **Using `index` for a piece that might be missing.** `"abc".index("z")` stops with
  `ValueError: substring not found`, a <DocLink doc="ValueError" />. Use `find` when "not there" is
  an answer you want to handle.
- **Capitals matter.** `"Yes" == "yes"` is `False`, and `"Hello".find("h")` is `-1`. Clean
  the case with `lower()` before comparing.

**Takeaway:** A method is a function called on a value with a dot, `text.upper()`. String methods
never change the string: they return a new one, so keep it with `text = text.strip()` or use it
at once. `strip`, `lower` and `replace` clean text, `find`, `count`, `startswith` and `endswith`
ask about it, and `find` gives `-1` where `index` stops with a `ValueError`. Methods chain from
left to right: `answer.strip().lower()`.
