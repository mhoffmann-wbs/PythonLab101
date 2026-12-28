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

Real rules often need more than one question: you may enter if you are at least 18 **and** have an ID.
There are two ways to build that. You can ask the questions one after the other, an `if` inside an
`if`: that is **nesting**. Or you can join the questions into one condition with `and`.

## Nesting: an if inside an if

A block can contain any statements, including another `if`. The inner `if` is indented one more level,
and it is only reached when the outer condition is `True`.

<PythonPanel code={examples.nested} />

In the step-through, the person is `20` but has no ID. Watch the ▶ marker: the outer test on line 3 is
`True`, so it goes into the block, where line 4 asks about the ID. That is `False`, so the ▶ jumps to
the block of the inner `else`, line 7. The outer `else` (line 8) belongs to the outer `if`, so its block (line 9) is skipped.

<StepPlayer spec={specs.nested} trace={traces.traces.nested} />

Nesting is useful when each question needs its own answer: here `Show your ID` and `Too young` are
different messages. The indentation shows which `else` belongs to which `if`.

## Combining with and, or, not

Three **logical operators** work on boolean values. The reference describes them
under <DocLink doc="reference:boolean" />:

- `a and b` is `True` only if both are `True`.
- `a or b` is `True` if at least one is `True`.
- `not a` turns `True` into `False` and the other way round.

When all you need is one message for "not allowed", combine the questions:

<PythonPanel code={examples.combined} />

`age >= 18 and has_id` is the same test as the two nested `if`s, in one line. Both parts must be
`True`; here `has_id` is `False`, so the output is `Not today`.

## Which operator first

Python works out `not` first, then `and`, then `or`, like multiplication before addition. Brackets
change the order. Try each line of the panel and compare it with the rule.

<PythonPanel code={examples.logic} />

- `True or False and False` is `True`: `and` goes first, `False and False` is `False`, then
  `True or False` is `True`.
- `(True or False) and False` is `False`: the brackets make `or` go first.
- `not True and False` is `False` (`not` first), but `not (True and False)` is `True`.

When you are unsure, add brackets: they cost nothing and tell the reader what you mean.

<Predict code={examples.predict} output={'True\nFalse\nFalse\n'}>

Apply the order: `not`, then `and`, then `or`. What do the three lines print?

</Predict>

## Truthiness and short-circuiting

A condition does not have to be a comparison. Python can treat any value as true or false, called its
**truthiness**: `0`, `0.0`, the empty string `""` and `None` count as `False`; nearly everything else
counts as `True`. The built-in <DocLink doc="bool" /> shows how a value is judged:

<PythonPanel code={examples.truthy} />

The output is `False True False True`, then `guest`. `or` and `and` do not always return `True` or
`False`: `name or "guest"` gives the first value that counts as true, so an empty name falls back to
`guest`.

Python also stops as soon as the answer is clear. In `a and b` with `a` false, `b` is never looked at;
this is **short-circuiting**. It is why this is safe:

<PythonPanel code={examples.shortCircuit} />

The first line prints `False` and never divides. The second line asks `10 / 0` and stops with
`ZeroDivisionError: division by zero`.

<TryThis>

- In the nested example, set `has_id = True`. Which message appears, and which lines does the ▶ visit?
- Set `age = 15` instead. Does the answer to the ID question matter now?

</TryThis>

## Common mistakes

- **Repeating only half of the condition.** `x == 1 or 2` is not "x is 1 or 2". Python reads it as
  `(x == 1) or 2`, and `2` always counts as true. Write `x == 1 or x == 2`.
- **`and` where you mean `or`.** "Not a weekend day" is `day != "Sat" and day != "Sun"`. With `or`,
  every day passes, because it differs from at least one of the two.
- **Nesting too deep.** Three levels of `if` are hard to read. Join questions with `and`, or use
  `elif`.

**Takeaway:** Nest an `if` inside an `if` to test step by step; join conditions with `and`, `or` and
`not` to test in one line. `not` binds first, then `and`, then `or`: use brackets when unsure. `0`
and `""` count as `False`, and `and`/`or` stop as soon as the result is clear.
