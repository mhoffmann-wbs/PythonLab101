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

A delivery log says `milk at 08:15`, `eggs at 10:40`, and some lines say nothing about a time at
all. You want every time. String methods such as `find`, `in` and `startswith` are enough when you
know the exact text you look for. They are not enough for "some digits, a colon, some digits",
because you do not know the digits in advance. For that you describe the **shape** of the text
with a **regular expression** (also called a **pattern**): a small language of its own, written
as a string, in which a few symbols stand for kinds of characters. The standard library module
`re` applies a pattern to a text (see <DocLink doc="lib:re" /> and the longer <DocLink doc="howto:regex" />).

## Patterns are raw strings

Patterns are full of backslashes, as in `\d` for "a digit". In a normal string a backslash starts
an escape sequence such as `\n`, so Python would try to read it. Put an `r` in front of the quotes
and you get a **raw string**: every backslash stays exactly as typed (see <DocLink doc="reference:string-literals" />). Write every pattern as `r"…"`.

<PythonPanel code={examples.raw} />

It prints `1` and then `2`: `"\n"` is one character (a line break), `r"\n"` is two (a backslash and
an `n`).

## The building blocks

A letter or digit in a pattern stands for itself. These pieces stand for more
(<DocLink doc="re.syntax" /> lists them all):

- `\d` a digit, `\w` a letter, digit or underscore, `\s` white space (a space, a tab, a line
  break), `.` any character except a line break.
- `+` one or more of the piece before it, `*` zero or more, `?` optional (zero or one).
- `{5}` exactly five, `{2,3}` two or three of the piece before it.
- `[aeiou]` one character out of a list, `[a-z]` one out of a range, `[^,]` one that is **not** in
  the list.
- `^` the start of the text, `$` its end.
- `( )` a **group**: it does not change what matches, but lets you pull that part out.

<PythonPanel code={examples.pieces} />

The output is `cat`, then `['hi_you', '42']`, then `['color', 'colour']` (the `u` is optional),
then `ueue`, then `12`, then `12` and last `None`: `^\d+$` wants the whole text to be digits, and
`12 apples` is not.

## Finding a match

`re.search(pattern, text)` looks through the text for the first place where the pattern matches
(<DocLink doc="re.search" />). It gives back a **match object** that knows what and where, or
`None` if there is no match. `match.group()` is the matched text.

<PythonPanel code={examples.search} />

The output is `<re.Match object; span=(6, 8), match='66'>`, then `66`, then `None`. `span` is
where the match sits in the text (start included, end excluded).

Because the result can be `None`, always ask first with `if match:`. A match object counts as true,
`None` as false. Parentheses in the pattern make groups, and `match.group(1)` is the text of the
first group (<DocLink doc="re.Match.group" />):

<PythonPanel code={examples.groups} />

It prints `09:30`, `09` and `30`: group 0 (or no number) is the whole match, group 1 and 2 are the
two parenthesised parts.

## Step through a log

The loop below reads three log lines. The pattern `at (\d+:\d+)` needs the word `at`, then one
group of digits, a colon and digits. Press → or **Play**.

<StepPlayer spec={specs.log} trace={traces.traces.log} />

Watch these steps:

- `re` is a module, a name that points to an object, as with the other imports.
- For `milk at 08:15`, `match` points to a match object. The memory view shows its text, `at 08:15`, the
  whole match including the word `at` (the text is cut off when it is long). The `if` is true, and `match.group(1)` is `08:15`, which `append` adds to
  `times`.
- For `no delivery`, `match` is `None`. The `if` is false and the loop moves on without calling
  `.group()`.
- The last line adds `10:40`. The program prints `['08:15', '10:40']`.

## All matches, and replacing

`re.findall(pattern, text)` gives **all** matches as a list of strings
(<DocLink doc="re.findall" />). With one group in the pattern the list holds the text of that
group. With several groups every entry is a tuple of the groups.

<PythonPanel code={examples.findall} />

The output is `['3', '12', '1']`, then `['09', '14']`, then `[('09', '30'), ('14', '45')]`.

`re.sub(pattern, replacement, text)` replaces **every** match (<DocLink doc="re.sub" />):

<PythonPanel code={examples.sub} />

It prints `call ###-####` and then `too many spaces`.

## Checking a whole input

`re.search` is happy with a match anywhere. To check that the **whole** text has a shape, use
`re.fullmatch` (<DocLink doc="re.fullmatch" />). It gives a match object or `None`.

<PythonPanel code={examples.fullmatch} />

The output is the match for `12345`, then `None` (six digits are too many), then a match again
for `search`, which only finds five digits somewhere, then `True` for the time and `True` for the
e-mail-like word.

<Predict code={examples.predict} output={"['3', '12', '1']\n"}>

What does `findall` give for `"3 apples, 12 pears and 1 melon"`? Think about the type of each
entry.

</Predict>

<TryThis>

- Click **Edit code** in the step-through and change `"no delivery"` to `"no delivery at 9"`. The
  pattern needs a colon, so the line still has no match.
- Change the pattern to `r"at (\d+)"`. Now `9` matches too, and the program prints `['08', '9', '10']`: all three entries are strings of digits.

</TryThis>

## Common mistakes

- **Forgetting the `r`.** `"\d"` happens to work today, but Python warns about the invalid escape
  sequence, and `"\b"` silently means something else. Always write `r"\d"`.
- **Calling `.group()` on `None`.** `re.search(r"xyz", text).group()` stops with
  `AttributeError: 'NoneType' object has no attribute 'group'` (see <DocLink doc="AttributeError" />). Check with `if match:` first.
- **Expecting numbers from `findall`.** The entries are strings, `'12'`, not `12`. Convert with
  `int(...)` before you calculate.
- **Letting `.*` grab too much.** `.*` takes as much as it can. On `"red","green","blue"` the
  pattern `".*"` matches the whole line, because it runs to the last quote. Use a narrower class,
  `"[^"]*"`, or the lazy `.*?`, and you get `"red"`.

<PythonPanel code={examples.greedy} />

- **Using `re.match`.** `re.match` only matches at the very **start** of the text, so
  `re.match(r"\d+", "apples 12")` is `None`. Use `re.search`, or `re.fullmatch` to check the whole
  text.

**Takeaway:** a pattern, written as a raw string `r"…"`, describes the shape of text with pieces
such as `\d`, `+`, `[a-z]` and `( )`. `re.search` finds the first match (a match object or
`None`, so check with `if match:`), `re.findall` gives all matches as strings, `re.sub` replaces
them and `re.fullmatch` checks a whole input.
