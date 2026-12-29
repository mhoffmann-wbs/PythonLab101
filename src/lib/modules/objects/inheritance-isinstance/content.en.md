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

A square is a kind of shape. Everything that is true of shapes is true of squares, and a square adds
details of its own: a side length, and its own way to compute the area. You have met this idea
already: a `KeyError` is a kind of `LookupError`, which is why `except LookupError` catches it.
Classes work the same way. A class can be declared as a **kind of** another class and then gets
everything the other class has. This is called **inheritance**. The class that is inherited from
is the **base class** (or parent), the class that inherits is the **subclass**. The tutorial covers
it in <DocLink doc="tutorial:inheritance" />.

## A subclass in memory

The base class name goes in parentheses: `class Square(Shape):`. A `Square` object now gets every
method of `Shape`, may define more, and may **override** a method by defining it again with the
same name. In the program below, `Shape` has `__init__()`, `area()` and `describe()`; `Square`
overrides `__init__()` and `area()` and inherits `describe()`. Press → or **Play**.

<StepPlayer spec={specs.square} trace={traces.traces.square} />

Watch these steps:

- Each `class` statement is one step. The class object for `Square` is drawn as `class Square(Shape)`:
  its header names the base class, and the box lists only the methods `Square` defines itself,
  `__init__` and `area`. `describe` is not in the box.
- `Square(3)` makes one new object and calls `Square`'s `__init__()` with `self` pointing to it.
  Line 14, `super().__init__("square")`, calls the **parent's** `__init__()`. The memory view now
  holds two frames that are both named `__init__`, one for `Square`'s version and one for
  `Shape`'s. Both have a `self` that points to the **same** object, but `Shape`'s version also has
  `name`, while `Square`'s has `side`.
- `Shape`'s `__init__()` sets `self.name` to `'square'` and returns. Back in `Square`'s `__init__()`,
  `self.side` is set to `3`. After that one object holds both attributes, `name` and `side`.
- `sq.describe()` is looked up in three places in this order: the object itself, then its class
  `Square`, then the base class `Shape`. `Square` has no `describe`, `Shape` has one, so that one
  runs. It reads `self.name`, which the parent's `__init__()` set. It returns `'a square'`.
- `sq.area()` is found in `Square` first, so `Square`'s version runs and returns `9`. `Shape`'s
  `area()`, which would return `0`, is hidden by the override and never runs.
- At the very end of the search comes <DocLink doc="object" />, the class that every class
  inherits from. A class written without a base inherits from `object`, which is why even a
  tiny class already has methods you never wrote.

A class can have more than one base, but you will rarely need that.

## What `super().__init__()` is for

The function <DocLink doc="super" /> gives access to the parent's version of a method. In `__init__()` it makes
sure the parent's attributes get set too. Without that call, the parent's `__init__()` never runs
and its attributes never exist:

<PythonPanel code={examples.noSuper} />

`print(sq.side)` prints `3`, then `sq.describe()` fails with
`AttributeError: 'Square' object has no attribute 'name'`: the inherited `describe()` works, but
the attribute it needs was never created (see <DocLink doc="AttributeError" />).

## Is this object a kind of that class?

The function <DocLink doc="isinstance" /> asks whether an object is an instance of a class **or of any
subclass** of it. <DocLink doc="issubclass" /> asks the same about two classes. `type(sq) is Shape`
only compares the exact class.

<PythonPanel code={examples.kinds} />

The output is `True`, `True`, `False`, `True`, `True`. A `Square` object is a `Square`, a `Shape`
and an `object`, but its exact type is not `Shape`. This is the same idea that made `except LookupError`
catch a `KeyError`: a kind of a class counts as that class.

<PythonPanel code={examples.family} />

The output is `JSONDecodeError`, then `True`. The `json` module's error type is a subclass of
`ValueError`, so `except ValueError` catches it (see <DocLink doc="json.JSONDecodeError" />).

<Predict code={examples.predict} output={'I say woof\nI say ...\n'}>

`speak()` is written only in `Animal` and calls `self.sound()`. `Dog` overrides `sound()`. What do
the two `print` lines show?

</Predict>

Reason: `Dog().speak()` finds `speak` in `Animal`, but inside it `self` is a `Dog`, so
`self.sound()` is looked up from `Dog` first and finds the override. For a plain `Animal` it finds
`Animal`'s own `sound()`.

<TryThis>

- In the step-through, click **Edit code** and delete the line `super().__init__("square")`. The
  run now stops inside `describe()` with `AttributeError: 'Square' object has no attribute 'name'`.
- In the step-through, delete the whole `area()` method of `Square`. The last line now prints `0`:
  `Shape`'s version is found instead.
- In the first `isinstance` panel, add `print(isinstance(sq, int))`. It prints `False`.

</TryThis>

## Common mistakes

- **Forgetting `super().__init__()`.** The parent's attributes are missing, and the error appears
  later, when some method reads one: `AttributeError`.
- **A typo in an override.** Writing `def aera(self):` does not override `area()`. It adds a
  new, unused method, and `area()` still runs the parent's version. Python does not warn.
- **`type(x) is Shape` for "is it a shape?".** It is `False` for a `Square`. Use
  `isinstance(x, Shape)`.
- **Using inheritance when it is not a "kind of".** A `Car` is not a kind of `Engine`; it has one.
  Keep an object inside an attribute instead (`self.engine = Engine()`).

**Takeaway:** `class Square(Shape):` makes a subclass that inherits every method of `Shape`.
Define a method again to override it, and call `super().__init__(...)` so the parent sets up its
attributes. Python looks a method up in the object, then its class, then the base classes, ending at
`object`. `isinstance(sq, Shape)` is `True` for a subclass object, `type(sq) is Shape` is not.
