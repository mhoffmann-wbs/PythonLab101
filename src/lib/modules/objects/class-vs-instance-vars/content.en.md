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

An object keeps its own data in **attributes**, set with `self.name = name`. A class can hold data
too: a name assigned in the class body, outside any method, is a **class variable**. It exists
**once**, on the class object, and every object made from the class can see it. A value set with
`self.x = …` is an **instance variable**: it belongs to one object only. This module is about
which one Python finds, and what happens when you change either. The two are described
in <DocLink doc="tutorial:class-instance-variables" />.

## Where Python looks

When you write `rex.kind`, Python looks in the object `rex` first. If `rex` has no attribute
`kind`, it looks in the class of `rex`. So an object can read a class variable as if it were its own. <DocLink doc="vars" /> shows what an object holds itself: a dictionary of its own attributes.

<PythonPanel code={examples.lookup} />

The output is `dog`, then `{'name': 'Rex'}`, then `False`. `rex.kind` works although `kind` is not
stored on `rex`: `vars(rex)` holds only `name`, and `"kind" in vars(rex)` is `False`. The value
comes from the class `Dog`.

## One class variable, two objects

The step-through makes the class a real object in memory, with its class variables and its methods
inside. Press → or **Play**.

<StepPlayer spec={specs.shadow} trace={traces.traces.shadow} />

Watch these steps:

- After the `class` statement the box `Dog` holds `kind`, `count` and the method `__init__`. No
  Dog object exists yet. The whole statement is one step: Python runs the indented lines once,
  and the names they assign become the contents of the class.
- In `__init__`, `self.name = name` puts `name` on the **new object**. `Dog.count += 1` changes
  `count` on the **class**: it is `1` after the first Dog and `2` after the second. Every Dog sees
  that one number, so it counts the objects made.
- `b.kind = "wolf"` does not change the class. It creates a new attribute `kind` on `b` alone.
  The class still holds `"dog"`, and `a` has no `kind` of its own, so `print(a.kind, b.kind)` shows
  `dog wolf`. The attribute on `b` **shadows** the class variable: Python finds it first.
- `Dog.kind = "pet"` changes the class variable. `a` has none of its own and now reads `pet`; `b`
  still reads `wolf`, because its own attribute comes first.

Reading `b.kind` looks up; assigning `b.kind = …` always writes to `b`. To change the value
for everyone, assign through the class name, as `Dog.kind = "pet"`.

<Predict code={examples.predict} output={"1 1 0\n"}>

`self.total += 1` is short for `self.total = self.total + 1`. The right side reads `total` from the
class, the left side assigns to the object. What do the two objects and the class show?

</Predict>

`self.total += 1` reads `0` from the class and then creates an instance attribute `total` with
`1` on that one object. The class counter is never touched and stays `0`. To count on the class,
name the class: `Counter.total += 1`.

## A list that everyone shares

A class variable that is a **mutable** object has a sharper edge. The name `tricks` below is
assigned once, in the class body, so there is **one** list for the whole class.

<StepPlayer spec={specs.shared} trace={traces.traces.shared} />

Watch these steps:

- After the `class` statement the class `Dog` holds `tricks`, an arrow to an empty list, next to
  the two methods.
- Both objects have only `name`. Neither has a `tricks` of its own.
- In `learn`, `self.tricks.append(trick)` looks up `tricks`, finds the class's list and changes it
  **in place**. No assignment to `self.tricks` happens, so no attribute is created on `a`.
- `print(b.tricks)` shows `['sit']`: Luna "learned" the trick Rex was taught.

It is the shared list of the chapter on lists, `b = a`, and the shared default of the chapter on
functions: one mutable object with several ways to reach it. The fix is to give every object its
own list in `__init__`, where `self` is the new object:

<PythonPanel code={examples.fixed} />

The output is `['sit'] []`. Now `self.tricks = []` runs once per object and puts a **separate**
list on each, so `learn` changes only the list of `a`. Use class variables for values that are the
same for every object (a label, a limit, a counter); use `self` for everything that belongs to
one object.

<TryThis>

- In the first step-through, click **Edit code** and add `print(vars(b))` at the end. Which
  attributes does `b` hold itself, and why is `count` not among them?
- In the second step-through, change `self.tricks.append(trick)` to
  `self.tricks = self.tricks + [trick]` and step through again. What does `print(b.tricks)` show
  now? The `+` builds a new list, and the assignment puts it on `a`, so the class list is not changed.

</TryThis>

## Common mistakes

- **Expecting `obj.x = …` to change the class variable.** It creates an attribute on `obj` that
  hides the class variable for that object only. Use `ClassName.x = …`.
- **`self.count += 1` for a counter.** It leaves the class counter alone and gives each object its
  own number, as in the Predict. Write `ClassName.count += 1`.
- **`count += 1` without a prefix.** In `__init__` this is a local name, not the class variable,
  and stops with `UnboundLocalError: cannot access local variable 'count' where it is not
associated with a value`. Class variables are reached through the class or `self`, never by
  their bare name inside a method.
- **A list or dictionary in the class body.** `tricks = []` is shared by all objects. Create it in
  `__init__` with `self.tricks = []`.
- **Looking for a class variable in `vars(obj)`.** It lists only the object's own attributes, so a
  class variable appears there only after an object has shadowed it.

**Takeaway:** A class variable is assigned in the class body and lives once on the class; an
instance variable is set with `self.x = …` and lives on one object. Reading `obj.x` looks at the
object, then at the class. Assigning `obj.x = …` always writes to the object and shadows the class
variable; `ClassName.x = …` changes it for all that do not shadow it. A mutable class variable
such as a list is shared by every object, so create per-object lists in `__init__`.
