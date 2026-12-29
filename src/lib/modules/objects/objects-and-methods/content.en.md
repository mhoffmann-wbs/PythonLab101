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

You have been calling things with a dot for a while: `text.upper()`, `numbers.append(4)`, `day.year`.
This module explains what the dot means. Every value in Python is an **object**: a piece of data in
memory that has a **type** (`str`, `list`, `int` …) and can carry **attributes**, which are names
that belong to the object and that you reach with a dot (see <DocLink doc="glossary:object" /> and <DocLink doc="glossary:attribute" />). An attribute can hold plain data, or it can hold a function.
A function attribute is called a **method** (<DocLink doc="glossary:method" />): `text.upper()`
calls the method `upper` of the string `text`, and the object in front of the dot is the one the
method works on.

## Memory step-through

Press → or **Play** to follow a string and a list through three kinds of method use.

<StepPlayer spec={specs.methods} trace={traces.traces.methods} />

Watch these steps:

- `word.upper()` builds a **new** string, `'PYTHON'`, and `loud` gets it. `word` still holds
  `'python'`: strings are <DocLink doc="glossary:immutable" />, so a `str` method can only return
  something new. The first `print` shows `python PYTHON`.
- `numbers.append(0)` and `numbers.sort()` change **the same list** in place: the list object in
  the memory view stays the same one while its items change, and no new name appears. These methods have nothing to
  return, so `numbers.sort()` gives back <DocLink doc="None" />, and `result` is `None`. At the end `numbers` is `[0, 1, 2, 3]`.
- `shout = word.upper` has no parentheses, so nothing is called. The name `shout` points to the
  method itself. Python calls this a **bound method**: it remembers the string `'python'` it
  belongs to. The memory view draws it as a `method upper` object: `self` is `'python'`, and
  `function` is `str.upper`, the function in the class `str` that will run.
- `shout()` calls it later, and `text` is `'PYTHON'`. The last line prints `PYTHON [0, 1, 2, 3] None`.

## Asking an object what it is and can do

`type(x)` tells you the type of an object (<DocLink doc="type" />), `isinstance(x, str)` asks whether it is
a `str` (<DocLink doc="isinstance" />), and `dir(x)` lists the names of its attributes
(<DocLink doc="dir" />). Use `in` to look for one of them.

<PythonPanel code={examples.inspect} />

It prints `<class 'str'>`, `True`, `True` (a string has an `upper` attribute) and `False` (it has no
`append`).

## Data attributes

Not every attribute is a method. Some hold plain data, and then you write **no parentheses**. A
complex number has `.real` and `.imag`, and a `date` from the `datetime` module (see <DocLink doc="datetime.date" />) has `.year`, `.month` and `.day`. `.weekday()` on the same date is a
method, so it has parentheses.

<PythonPanel code={examples.attributes} />

It prints `3.0 4.0`, then `2026 12 28`, then `0` (Monday is 0).

The rule of thumb: parentheses mean "run this function now". Without them you get the attribute itself.
The type of an object decides which attributes it has. In the next module you will define your own types, with
attributes and methods you choose.

<Predict code={examples.predict} output={"None\n['apple', 'fig', 'pear']\nAda\n"}>

One list method and one string method. What do the three lines print? Think about which of them
changes its object and what each call returns.

</Predict>

<TryThis>

- In the step-through, click **Edit code** and replace `numbers.sort()` by `sorted(numbers)`.
  `sorted` is a function that returns a new list, so `result` now points to a second list and
  `numbers` stays `[3, 1, 2, 0]`.
- In the first panel, ask `dir(text)` for other names, for example `"lower"`, `"split"`, `"sort"`.
- In the step-through, put `print(shout)` at the end. It shows a text like `<built-in method upper of str object at 0x…>`.

</TryThis>

## Common mistakes

- **Forgetting the parentheses.** `word.upper` is not an error, but it is also not `'PYTHON'`: it
  is the bound method, and `print(word.upper)` shows `<built-in method upper of str object at 0x…>`
  (the number after `0x` differs from run to run).
- **Using the result of an in-place method.** `numbers = numbers.sort()` sorts the list and then
  binds `numbers` to `None`. The next `numbers.append(5)` fails with
  `AttributeError: 'NoneType' object has no attribute 'append'`. Call `numbers.sort()` on its own line.
- **Throwing away the result of a str method.** `name.upper()` on a line of its own does nothing
  visible: `name` is unchanged. Write `name = name.upper()` if you want the new string under the old name.
- **A method the type does not have.** `[1, 2].upper()` fails with
  `AttributeError: 'list' object has no attribute 'upper'`. The message names the type of the object and the
  missing attribute; `dir(obj)` shows what is available.

**Takeaway:** every value is an object with a type and attributes. A method is a function attribute called
as `obj.method(...)`. `str` methods return new strings because strings cannot change; `list` methods like
`append` and `sort` change the list and return `None`. Without parentheses a method is only looked up, as a bound
method that remembers its object. `type`, `isinstance` and `dir` tell you what an object is and what it can do.
