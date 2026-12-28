<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

When a program asks a question with `input()`, the answer is whatever was typed: `4`, `four`, an
empty line. Calling `int()` on `four` stops the program with a `ValueError`. It is better to
**check** the text first and convert only when the conversion will work. A text knows what it
contains, and you ask it with a **method**: a function that belongs to a value and is called with a
dot, as in `answer.isdigit()`. The `is…` methods answer `True` or `False`, so they fit straight
into an `if`.

## Asking a text what it contains

The methods you will use most:

- `isdigit()` is `True` when the text is made of digits only, and is not empty. See
  also <DocLink doc="str.isdigit" />.
- `isalpha()` is `True` when it is made of letters only, and is not empty
  (<DocLink doc="str.isalpha" />).
- `isalnum()` allows letters and digits.
- `isspace()` is `True` when it holds only blanks, tabs or line breaks.
- `isupper()` and `islower()` are `True` when the letters in it are all upper or all lower case.

The whole family is listed in <DocLink doc="types:str-methods" />. Here they are on small texts:

<PythonPanel code={examples.checks} />

The output is `True False`, then `True False`, then `True True True`, then `True False False False`.
A space is not a letter or a digit, so `"a b".isalnum()` is `False`. The last line holds the
surprises: `"-5"` and `"3.5"` are not "digits only", because the minus sign and the point are
characters too, and an empty text `""` is `False`: there is nothing to be made of digits.

## Validate before you convert

This is the use you will meet most often: type in a number, check, then convert.

<PythonPanel code={examples.validate} />

Type `4` and the output is `Total: 10.0`. Type `-5`, `3.5` or just press Enter, and the `else` branch
answers `Digits only, please, not '-5'` (or `'3.5'`, or `''`): `repr` shows the text with quotes,
so an empty answer is visible. This check accepts whole numbers without a sign only. Decimals and
negative numbers need more work, which later chapters will give you.

## Comparing texts

`==` on two texts asks whether they are the same, character by character, and it is
**case-sensitive**: `"Tea" == "tea"` is `False`. To ignore case, turn both sides into lower case
first with `lower()` (<DocLink doc="str.lower" />).

`<` and `>` compare texts like a dictionary would, one character at a time from the left, and the
first difference decides. But what counts as "smaller" for a character is its **code**, a number
that every character has, and every capital letter has a smaller code than every lower case
letter. So `"Zebra" < "apple"` is `True`. The same rule applies to digits in a text: `"10" < "9"`
compares `"1"` with `"9"` and stops there, so it is `True`, while for the numbers, `10 < 9` is `False`.

<PythonPanel code={examples.compare} />

The output is `False`, `True`, `True`, `True`, `False`.

## Characters are numbers

Python can show you the code of a character. `ord("A")` gives `65` and `chr(65)` goes back to
`"A"`; see <DocLink doc="ord" /> and <DocLink doc="chr" />. The codes come from **Unicode**, a
table that gives every character in every writing system its own number, its **code point**:
letters, digits, accents, symbols and emoji. The first 128 entries are the characters of a plain
English keyboard. Capital letters are in order (`A` is 65, `B` is 66, ...), lower case letters are
in order too (`a` is 97, `b` is 98, ...), and the digit `0` is 48. Everything else has a number
as well. More in the <DocLink doc="howto:unicode" />.

<PythonPanel code={examples.codes} />

The output is `65 97 48`, then `a B`, then `233 8364` for `é` and `€`, and last `b`: the letter
after `a`, found by adding 1 to its code.

## Shifting letters

Adding to a code gives another letter, which is the idea of the classic **Caesar cipher**: every
letter is replaced by the one a fixed number of places further on. At the end of the alphabet it
must wrap around, which is what `%` is for: `ord(letter) - 97` is the position of the letter in
the alphabet (0 to 25), adding 3 and taking `% 26` keeps it in that range, and adding 97 turns it
back into a code. Characters that are not letters stay as they are. The `97` is the code of `a`, so this version works
for lower case letters only.

<PythonPanel code={examples.shift} />

The output is `cheud fdw`: `z` wrapped around to `c`, and the space stayed.

<Predict code={examples.predict} output={"True\nFalse\nFalse\nTrue\n"}>

Four comparisons of texts. Which of them are `True`? Think about which code comes first.

</Predict>

<TryThis>

- In the last panel change the shift `3` to `13` and run it. The output becomes `mroen png`.
- In the panel that asks `How many cups?`, type `forty` instead of a number. The `else` branch answers
  `Digits only, please, not 'forty'`.

</TryThis>

## Common mistakes

- **Converting without checking.** `int("four")` stops with
  `ValueError: invalid literal for int() with base 10: 'four'`. Check with `isdigit()` first. That
  is a <DocLink doc="ValueError" />: the type is right, the content is not.
- **Expecting `isdigit()` to accept negative numbers or decimals.** `"-5".isdigit()` and
  `"3.5".isdigit()` are `False`.
- **Forgetting the empty text.** `"".isdigit()` is `False`, but `int("")` would fail as well, so
  the check protects you here too.
- **Comparing without caring about case.** `"Yes" == "yes"` is `False`. Compare
  `answer.lower() == "yes"`.
- **Sorting numbers as text.** Texts compare by character, so `"10" < "9"` is `True`. Convert with
  `int()` before comparing numbers.
- **Forgetting the brackets.** `answer.isdigit` without `()` is not a check but the method
  itself, and an `if` on it is always true.

**Takeaway:** The `is…` methods (`isdigit`, `isalpha`, `isalnum`, `isspace`, `isupper`, `islower`)
turn a question about a text into `True` or `False`, so check with `isdigit()` before `int()`.
`==` is case-sensitive, and `<` and `>` compare character by character by code. Every character
has a Unicode code point: `ord` gives it, `chr` turns it back into a character.
