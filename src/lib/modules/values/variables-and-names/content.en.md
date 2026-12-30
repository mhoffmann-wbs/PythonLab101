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

A program has to remember things: a price, a city, today's temperature. Python keeps each of them
as a **value** in the computer's memory, such as the number `3` or the text `"Lisbon"`. To use a
value again later, you give it a **name**.

`price = 3` is an **assignment**. Read it from right to left: Python first makes the value on the
right, `3`, and then lets the name `price` point to it. From then on, `price` in your code stands for
the value it points to. A name that points to a value is called a **variable**.

The `=` sign is not the "equals" of maths. It doesn't claim that both sides are equal; it is an
instruction: let this name point to that value. The Python reference describes it under
assignment statements: <DocLink doc="reference:assignment" />.

## Step by step through memory

The step-through below shows what happens in memory, line by line. On the left are the names: Python
keeps the names of your program in a box called **Global** (you'll meet more of these boxes with
functions). On the right are the **objects**: every value lives in memory as an object, and an arrow
shows which object a name points to. Press → or **Play**.

<StepPlayer spec={specs.total} trace={traces.traces.total} />

Watch the last steps:

- `total = price * count` works out `3 * 2` once, and `total` points to the result, a new object
  `6`.
- `price = 4` doesn't change the object `3`. Python makes a new object `4` and moves the name `price`
  to it. Giving a name a new value like this is called **rebinding** it. Nothing points to `3` any
  more, so the step-through stops showing it.
- `total` still points to `6`. A variable keeps the value it was given, not the calculation that made
  it, so `print(total)` prints `6`.

Later step-throughs draw small values such as numbers and short text right next to their name, to
save space. The idea stays the same: a name points to a value.

<Predict code={examples.predict} output={'15 10\n'}>

`b = a` lets `b` point to the same object as `a`. Then `a` is rebound. What does the last line
print?

</Predict>

## Names in a program

Here, two variables describe the weather in a city. The program prints a sentence, raises the
temperature and prints again.

<PythonPanel code={examples.weather} />

The output is `Lisbon is 21 degrees`, then `Lisbon is now 24 degrees`. As maths,
`temperature = temperature + 3` would be nonsense; as an instruction it is clear: take the value
`temperature` points to now (`21`), add `3`, and let `temperature` point to the result (`24`).

<TryThis>

- Change the city to your own and run the program again.
- Put `temperature = 30` on a new line before the last `print`. Which temperature does the last
  line print now?
- In the step-through above, press **Edit code**, change `price = 4` to `count = 5` and press **Step
  through**. Does `total` change?

</TryThis>

## Several names in one line

One assignment can give several names a value at once. Put the names on the left and the values on
the right, each separated by commas: `width, height = 4, 3` lets `width` point to `4` and `height`
to `3`. This is a **multiple assignment**. There must be as many values as names.

<PythonPanel code={examples.pair} />

It prints `12`. Python works out **all** values on the right first, and only then lets the names on
the left point to them. That makes a neat trick possible: swapping two names. Press → or **Play**.

<StepPlayer spec={specs.swap} trace={traces.traces.swap} />

In line 3, the right side `right, left` is worked out first: the objects `'coffee'` and `'tea'`. Then
`left` points to `'coffee'` and `right` to `'tea'`. Python makes no new objects; the two arrows just
trade places. Chapter 6 shows what happens behind the scenes (a tuple).

The obvious way in two lines doesn't work:

<PythonPanel code={examples.swapWrong} />

It prints `coffee coffee`. After `left = right`, both names point to `'coffee'`, and nothing points
to `'tea'` any more, so `right = left` has nothing to swap back.

## Good names

A name may contain letters, digits and the underscore `_`. It can't start with a digit and can't
contain a space. Upper and lower case count: `price` and `Price` are two different names. Words that
Python itself uses, such as `class`, `for` or `if`, are **keywords** and can't be names. They are
all listed under <DocLink doc="reference:identifiers" />.

By convention, Python names are written in lower case, with an underscore between words:
`unit_price`, `first_name`. Choose names that say what the value means: `temperature` tells the
reader more than `t`.

<TryThis>

- Write `2nd_price = 5` in the panel above and run it. Python stops with
  `SyntaxError: invalid decimal literal`: a name can't start with a digit. `price_2` works.
- `my price = 3` stops with `SyntaxError: invalid syntax`, and so does `class = 3`.

</TryThis>

## Common mistakes

- **Using a name before it has a value.** Python runs from the top down, and a name exists only once
  its assignment has run. `print(count)` above `count = 1` stops with
  `NameError: name 'count' is not defined`.
- **A typo in a name.** Python can't know what you meant, but it makes a suggestion. Run the panel
  below: the error ends with `NameError: name 'prise' is not defined. Did you mean: 'price'?`. A
  wrong capital letter gets the same help: `print(Price)` suggests `price`.
- **Different numbers of names and values.** `width, height = 4, 3, 2` stops with
  `ValueError: too many values to unpack (expected 2, got 3)`.
- **Expecting a variable to update itself.** As with `total` above: a variable keeps the value it
  got. If `price` changes later, work out `total` again.

<PythonPanel code={examples.typo} />

**Takeaway:** `name = value` lets a name point to a value, an object in memory. Assigning to the name
again moves it to a new value; other names keep theirs. Names consist of letters, digits and `_`,
don't start with a digit, and upper and lower case count. `a, b = b, a` swaps two names, because the
right side is worked out first.
