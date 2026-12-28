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

A product code such as `KB-4711-X` is not one lump: the first two letters say which shelf it
belongs to, the digits are the item number, the last letter is a size. To read those parts you
need to reach into the text. You already know that a piece of text is a **string** (type `str`,
see <DocLink doc="tutorial:strings" />) and how to write one, with its quotes and escape
sequences (see the chapter on values). This module looks at what a string is made of: a row of
**characters**, one after the other, such as letters, digits, spaces and dashes. Python calls a
row of things in a fixed order a **sequence** (<DocLink doc="types:sequence" />), and a string is one.

## Counting, indexing, slicing

`len(code)` counts the characters (<DocLink doc="len" />). Every character has a position, its
**index**, and Python starts counting at **0**: in `KB-4711-X` the `K` has index `0`, the `B` index
`1`, and the last of the nine characters has index `8`. Square brackets with an index pick that
character: `code[0]`. A **negative index** counts from the end: `code[-1]` is the last
character, `code[-2]` the one before it.

A **slice** takes a whole piece. `code[3:7]` means "from index 3 up to, but **not including**,
index 7", so it gives the characters at the indices 3, 4, 5 and 6. Leave out the start and the
slice begins at the first character, leave out the stop and it runs to the end. A third number is the **step**: `[start:stop:step]`.
A step of `-1` walks backwards, so `code[::-1]` is the whole string reversed. See the language reference pages on subscriptions (<DocLink doc="reference:subscriptions" />) and slicings (<DocLink doc="reference:slicings" />).

The word `in` asks whether a smaller piece of text, a **substring**, appears inside a string. It gives `True` or `False`
(<DocLink doc="reference:membership" />).

<PythonPanel code={examples.code} />

The nine characters give `9`. Then come `K B`, then `X -` (the last character, then the one before it), then
`4711` (the indices 3 to 6), then `KB X` (`code[:2]` is the first two characters and `code[8:]` starts at the last), then the
reversed code `X-1174-BK`, and finally `True False`: `"4711"` is part of the code, `"4712"` is not.

A slice never fails: if the numbers go past the ends, Python
cuts at the ends, and when the start is not before the stop you get the empty string `""`.
`code[3:100]` is `4711-X`.

## Putting strings together, and walking through them

`+` glues two strings into a new one and `*` with a whole number repeats a string: `"ab" * 3` is
`ababab`. A `for` loop can take a string directly. It then runs once per character,
and the loop variable holds that character in turn: `for ch in word:`. Here `ch` is just a name for "the
current character", you can pick any other.

<PythonPanel code={examples.build} />

The first line prints the initials `GH`, then `Grace Hopper` and ten dashes. The loop prints `c`, `a`, `t`, each
on its own line. The last loop counts the vowels of `banana` with a counter, as in the chapter on loops, and prints `3`.

## A string never changes: it is replaced

You cannot change a character of a string. `word[0] = "J"` stops with
`TypeError: 'str' object does not support item assignment`. A string is **immutable**
(<DocLink doc="glossary:immutable" />): once made, it stays as it is. To get "another" string, you build a new one
and let the name point to it. Press → or **Play**. Every value is drawn as an object here, so you can see the strings.

<StepPlayer spec={specs.greeting} trace={traces.traces.greeting} />

Watch these steps:

- `greeting = "hello"` makes one string object, `'hello'`. `old = greeting` gives it a second name: still one object.
- `first = greeting[0]` makes a new, one-character string `'h'`.
- `greeting = "J" + greeting[1:]` builds a **new** string, `'Jello'`. The name `greeting` moves to it,
  while `old` still points to `'hello'`. The first string was not touched.
- The `print` line shows `Jello hello`: two names, two different strings.
- `last = greeting[-1]` is `'o'`, `len(greeting)` is the number `5`, and `first + last` builds `'ho'`.
  The last line prints `ho 5`.

The step-through shows the strings that end up with a name. The short pieces on the way
(such as `"J"` and the slice) are used up at once and are not drawn.

<Predict code={examples.predict} output={"desserts\ntre\nsed\n"}>

Three lines print pieces of `"stressed"`. What does each line print?

</Predict>

<TryThis>

- Click **Edit code**, replace the line `greeting = "J" + greeting[1:]` with `greeting[0] = "J"` and
  step through again. The run stops at that line with the `TypeError` from above.
- Click **Edit code** and add `print(greeting[5])` as a last line. The run stops with
  `IndexError: string index out of range`, because `'Jello'` has the indices 0 to 4.

</TryThis>

## Common mistakes

- **Counting from 1.** `code[1]` is the **second** character, `B`. The first is `code[0]`.
- **An index equal to the length.** A string of 9 characters has the indices 0 to 8. `code[9]` stops with
  `IndexError: string index out of range`, and so does `code[-10]`. This is an <DocLink doc="IndexError" />.
  Slices are the exception: they never fail.
- **Changing a character in place.** `code[0] = "X"` is a `TypeError` (<DocLink doc="TypeError" />).
  Build a new string, `"X" + code[1:]`, and assign it to the name.
- **Adding a number to text.** `"item " + 5` stops with
  `TypeError: can only concatenate str (not "int") to str`. Turn the number into text first: `"item " + str(5)`.
- **Forgetting that a slice stops before the stop index.** `code[3:7]` has four characters, not five.

**Takeaway:** A string is a sequence of characters: `len` counts them, `s[i]` picks one (from 0, or from
the end with negative numbers), `s[start:stop:step]` cuts a piece (stop excluded), `in` finds a substring, `+` and `*`
build new strings, and `for ch in s` visits each character. A string is immutable: you never change it, you build a new
one and rebind the name.
