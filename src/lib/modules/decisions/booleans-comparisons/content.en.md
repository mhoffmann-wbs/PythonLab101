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

Until now, a program ran every line, from top to bottom. To react to a situation, a program first has
to ask a question: is the visitor tall enough? Is the password right? In Python, the answer to such a
question is one of exactly two values, `True` or `False`. They are the **boolean** values (type
`bool`, named after the mathematician George Boole). Note the capital letter: `True` is a value,
`true` is just an unknown name.

A **comparison** is an expression that asks a yes/no question about two values and gives a boolean.
Python has six **comparison operators**:

- `==` equal to, `!=` not equal to,
- `<` less than, `<=` less than or equal to,
- `>` greater than, `>=` greater than or equal to.

<PythonPanel code={examples.ride} />

The output is `True`, `False`, `True`, `False`, and finally `<class 'bool'>`: the type of the answer is
`bool`. The full list is in the Python reference: <DocLink doc="reference:comparisons" />.

## A comparison is a value

Like `3 * 2`, a comparison is worked out first, and then you can do something with the result, for
example let a name point to it. In the step-through, `ok = height >= minimum` works out `150 >= 140`
and `ok` points to `True`. Press → or **Play**.

<StepPlayer spec={specs.ok} trace={traces.traces.ok} />

`True` and `False` are drawn right next to the name, as small values are. The comparison itself is
gone after line 3: `ok` keeps the answer, not the question.

## `=` is not `==`

These two look alike and do different things:

- `height = 150` is an **assignment**: let `height` point to `150`. It changes memory.
- `height == 150` is a **comparison**: is the value `height` points to equal to `150`? It asks, gives
  `True` or `False`, and changes nothing.

<Predict code={examples.predict} output={'False\nTrue\nTrue\n'}>

Equal speeds, three questions. What do the three lines print?

</Predict>

## Text, boundaries and chains

<PythonPanel code={examples.more} />

- Strings are compared character by character, and **case matters**: `"apple" == "Apple"` is
  `False`. With `<` and `>`, words in lower case go by the alphabet: `"apple" < "banana"` is `True`.
  Capital letters come before all lower-case ones, so `"Zoo" < "apple"` is `True` as well.
- A string is never equal to a number: `"5" == 5` is `False`, because `'5'` is text and `5` is a number
  (that is what <DocLink doc="input" /> gives you until you convert).
- A **chained comparison** such as `0 <= x < 10` asks whether `x` lies between the two limits, the
  way you write it in maths. Here `0 <= 7 < 10` is `True` and `0 <= 17 < 10` is `False`.

<TryThis>

- In the first panel, change `height` to `140`. Which of the four lines change? `>=` and `<` are the
  pair to watch: a value on the boundary counts as "equal", so `>=` is `True` and `<` is `False`.
- Ask `print(3 == 3.0)`. Python compares the numbers, not the types, so it prints `True`.

</TryThis>

## Same value, or same object: `is`

`==` asks whether two values are **equal**. Python has a second question, `is`: do two names point to
the **same object** in memory? Usually the answers agree, but not always. Press → or **Play**.

<StepPlayer spec={specs.same} trace={traces.traces.same} />

`a` points to an object `1000`. `int("1000")` makes a number from text while the program runs, so
`b` gets a **second** object with the same value. `c = a` makes no new object: `c` points to the one
`a` points to. The first line prints `True False`: `a` and `b` are equal but not the same object. The
second prints `True`. `is not` asks the opposite of `is`. Both are described
in <DocLink doc="reference:is" />.

Whether two equal numbers or texts happen to be one object is up to Python, and it changes from
case to case. So for numbers and text, always ask with `==`. `is` has one everyday use: asking
about <DocLink doc="None" label="None" />, the value that means "nothing here". There is only one `None`
object, and Python's style guide asks you to check for it with `is`:

<PythonPanel code={examples.none} />

It prints `True`, then `False`.

## Common mistakes

- **`=` instead of `==`.** `height = 140` does not ask anything: it changes `height`. When you want
  the answer, write `height == 140`.
- **Comparing text and numbers with `<`.** `"5" == 5` is just `False`, but `"5" < 5` stops with
  `TypeError: '<' not supported between instances of 'str' and 'int'`. If the text came from
  `input()`, convert it first: `int("5") < 5`.
- **Comparing decimal numbers with `==`.** `0.1 + 0.2 == 0.3` is `False`, because `0.1 + 0.2` is
  `0.30000000000000004` (the module on operators explains why). Round first: `round(x, 2)` rounds
  `x` to two decimal places, and `round(0.1 + 0.2, 2) == 0.3` is `True`.
- **Using `is` for numbers or text.** `a is b` can be `False` for two equal values, as in the
  step-through. Compare values with `==`, and keep `is` for `None`.
- **Forgetting the boundary.** Whether `>` or `>=` is right depends on the case: "older than 18"
  and "18 or older" differ for exactly one age.

<PythonPanel code={examples.mixed} />

**Takeaway:** A comparison (`==`, `!=`, `<`, `<=`, `>`, `>=`) gives `True` or `False`, a value of type
`bool`. `=` assigns, `==` asks. Case matters in strings, a string never equals a number, and
`0 <= x < 10` chains two comparisons. `is` asks whether two names point to the same object: use it
for `None`, and `==` for everything else. Round decimal numbers before comparing them with `==`.
