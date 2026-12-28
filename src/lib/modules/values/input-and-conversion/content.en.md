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

So far, every value was written into the code. A program gets more useful when it asks the person
who runs it. That is **input**. The built-in function <DocLink doc="input" /> shows a message, the
**prompt**, waits until you type a line and press Enter, and gives back what you typed.

<PythonPanel code={examples.greet} />

Press **Run in browser**. Below the output a field appears: the program is waiting for you. Type
your name and press Enter (or **Send**). The program carries on and greets you. What you typed shows
up in the output after the prompt, as it would in a terminal window on your own computer.

## input() always gives text

The step-through below asks for a name and an age. The answers are already filled in: `Ada` and
`36`. Look closely at how the two values appear in memory.

<StepPlayer spec={specs.age} trace={traces.traces.age} />

`age` holds `'36'`, with quotes. Quotes mean text: `input()` always returns a string, even when you
type only digits. For Python, `'36'` is two characters, a `3` and a `6`, not a number.

Every value has a **type**, which says what kind of value it is and what you can do with it:

- `'36'` is a `str` (a string, text),
- `36` is an `int` (an integer, a whole number),
- `3.5` is a `float` (a number with a decimal point; the name comes from "floating point").

To calculate with the answer, **convert** it to a number: <DocLink doc="int" /> makes the whole
number `36` from the text `'36'`. That is what line 3 does with `int(age) + 1`; `next_year` then
points to the number `37`, without quotes.

<Predict code={examples.predict} output={'34\n7\n'}>

`+` joins two strings, and adds two numbers. What do the two lines print?

</Predict>

## Converting between types

`int()`, <DocLink doc="float" /> and <DocLink doc="str" /> each take a value and give you a new
value of their type:

<PythonPanel code={examples.convert} />

- `int("42")` and `int(" 42 ")` both give `42`: spaces around the digits don't matter.
- `float("3.5")` gives `3.5`, and `float("7")` gives `7.0`. A float always shows a decimal point.
- `str(42)` turns the number back into the text `"42"`, so `+` can join it with `"!"`: `42!`.

Often you convert the answer right away, by putting the `input()` call inside the `int()` call.
Python works from the inside out: first `input()` asks, then `int()` converts the answer.

<PythonPanel code={examples.year} />

<TryThis>

- Run it and enter `1995`. The program prints `In 2030 you will turn 35`.
- Enter `nineteen`. `int()` stops with
  `ValueError: invalid literal for int() with base 10: 'nineteen'`: that text is no whole number.
- Enter `1995.5`. That fails too: `int()` only reads whole numbers. Change `int` to `float` and try
  again.

</TryThis>

## Common mistakes

- **Calculating with the text.** Without a conversion, `age + 1` asks Python to join a string and a
  number, and it stops with `TypeError: can only concatenate str (not "int") to str`. Run the panel
  below, enter any age, then fix it with `int(age) + 1`.
- **A decimal comma.** Python writes decimal numbers with a point. `float("3,5")` stops with
  `ValueError: could not convert string to float: '3,5'`; `float("3.5")` works.
- **A prompt without a space at the end.** `input("Your name?")` puts what you type right after the
  question mark: `Your name?Ada`. End the prompt with a space.

<PythonPanel code={examples.forgot} />

**Takeaway:** `input(prompt)` shows the prompt and returns the typed line as a string, always.
Convert it with `int()` for whole numbers or `float()` for decimal numbers before you calculate;
`str()` turns a number back into text.
