<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Before you write a program, you need to know how to solve the problem yourself. The way to solve
it, written as steps, is an **algorithm**. A cooking recipe is one. A good algorithm has three
properties:

- **Finite**: it ends after a limited number of steps.
- **Unambiguous**: every step has exactly one meaning. "Add some salt" is ambiguous, "add one
  teaspoon of salt" is not.
- **Ordered**: the steps run in a fixed order, and each may use the results of earlier ones.

A program is an algorithm written in a programming language. Writing the algorithm first, in plain
words, keeps you from mixing two jobs: finding out _what_ to do and finding out how to say it in
Python.

## Break the problem into steps

Let's take a problem: four friends have dinner, the food costs 48 euros and the drinks 22, and
they want to add a 10 percent tip and share the total equally. "Work out the bill" is too big to
write as one instruction. **Decomposition** means cutting a big problem into small steps until each
step is easy:

1. Add food and drinks. This is the subtotal.
2. Work out the tip: a tenth of the subtotal.
3. Add the tip to the subtotal. This is the total.
4. Divide the total between the people.

Each step uses the result of an earlier one, so the order matters. Now write the same steps as Python.
The plain-words steps stay in the program as comments, so every line of code has its reason next to it.

To keep the results of the steps, the program uses **variables**: `food = 48` lets the name `food`
stand for the value `48`, and later lines can use the name. The chapter on values explains how this
works in memory; here a variable is simply a label for a number. Python writes `+`, `-`, `*` for the
usual operations and `/` for division (<DocLink doc="tutorial:numbers" />).

<PythonPanel code={examples.bill} />

The output is `Tip: 7.0`, `Total: 77.0` and `Each person pays 19.25`. The tip is `7.0` and not `7`:
dividing with `/` always gives a decimal number, even when the result is whole.

<Predict code={examples.predict} output={'1.5 hours\n'}>

The step "divide the minutes by 60" gives the hours. What does this print?

</Predict>

<TryThis>

- Change `people = 4` to `people = 5` and run it again. Each person now pays `15.4`.
- Change the tip to a fifth of the subtotal. Which step of the algorithm changes?
- Move the line `tip = subtotal / 10` below the line `total = subtotal + tip` and run it. Python
  reports `NameError: name 'tip' is not defined`: a step can only use what an earlier step produced. The
  hint `Did you mean: 'zip'?` after it is only a guess by Python; ignore it when it makes no sense.

</TryThis>

## Common mistakes

- **A step that isn't precise.** "Split the bill fairly" can't be run. Ask yourself for each step:
  could two people read it differently? If yes, split it into smaller steps.
- **Steps in the wrong order.** The total needs the tip, so the tip comes first. Walk through your
  steps in order with real numbers on paper before you write code.
- **Skipping the plain words.** If the code gives a wrong result, comments show whether the
  algorithm or its translation to Python is at fault.

**Takeaway:** an algorithm is a finite, unambiguous, ordered list of steps. Cut the problem into small
steps, write them in plain words, then turn each into a line of Python.
