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

So far you have used types that Python ships with: `int`, `str`, `list`, `dict`. A bank account is not
one of them: it belongs to an owner, it has a balance, and you can pay money in. With the statement
`class` you define such a type yourself (see <DocLink doc="reference:class" /> and the glossary entry <DocLink doc="glossary:class" />). A **class** is a blueprint. Calling it, as in `Account("Ada", 50)`,
builds a new object from the blueprint, an **instance** of the class.

## The parts of a class

Here is a class for an account, with two methods:

<PythonPanel code={examples.account} />

The output is `70 15`. Here is what each part does:

- `class Account:` starts the class. By the naming rules of PEP 8, class names are written in
  `CapWords`: every word starts with a capital letter and there are no underscores.
- `def __init__(self, owner, balance):` is a **method**, a function defined inside a class (see <DocLink doc="glossary:method" />). The name has double underscores on both sides: it is a special
  name that Python calls by itself. When you write `Account("Ada", 50)`, Python makes a new, empty
  object and then runs `__init__` on it, so `__init__` is the place to set the object up
  (<DocLink doc="object.__init__" />).
- `self` is the first parameter of every method. It is the object the method works on. In
  `__init__` it is the brand-new object; you never pass it yourself, Python fills it in.
- `self.owner = owner` creates an **attribute** on that object, a name that belongs to it (see <DocLink doc="glossary:attribute" />). The part after the dot is the attribute, the part before is
  the object it hangs on. `owner` alone is just the parameter, `self.owner` is the attribute that lives on.
- `deposit(self, amount)` is an ordinary method. In `ada.deposit(20)`, Python puts `ada` into `self`
  and `20` into `amount`.

The module on objects and methods showed that `"abc".upper()` calls a method on an object. Your own
methods work the same way.

## Memory step-through

A `class` statement makes one object of its own, the class, which holds the methods. Press → or
**Play** and watch what the two calls of `Account` build.

<StepPlayer spec={specs.account} trace={traces.traces.account} />

Watch these steps:

- The `class` statement runs as a single step. Afterwards `Account` points to a class object, and the
  methods `__init__` and `deposit` are functions that belong to it. Nothing of their bodies has run.
- `Account("Ada", 50)` makes a new Account object and calls `__init__` with a frame of its own. `self`
  points to the new object, `owner` and `balance` to the arguments.
- `self.owner = owner` and `self.balance = balance` add the attributes to the object that `self`
  points to. The object grows in memory.
- `__init__` returns `None`, its frame goes away, and `ada` points to the new object. The second call
  does the same and gives `bob` an object of its own.
- `ada.deposit(20)` creates a frame for `deposit`: `self` points to the **same** object as `ada`, and
  `amount` is `20`. `self.balance += amount` changes the balance of Ada's object only. The balance of
  Bob's object stays `10` until `bob.deposit(5)`.

Each instance has its own attributes. That is what a class gives you: one blueprint, many objects, each
with its own state.

<Predict code={examples.predict} output={'2 1\n'}>

`morning` and `evening` are two instances of `Counter`. Each starts at 0 steps. What does the last
line print?

</Predict>

## What `ada.deposit(20)` really is

`ada.deposit(20)` is a short way to write `Account.deposit(ada, 20)`: the method is a function in the
class, and the dot syntax passes the object in front of the dot as the first argument. You can try
both ways, and look at what Python shows for an instance and its type.

<PythonPanel code={examples.inspect} />

The first line prints `<class '__main__.Account'>`: the type of `ada` is the class you defined. The second
prints something like `<__main__.Account object at 0x7f3a1c2b5d90>`, the default text for an instance: the
class name and an address in memory. The address is different on every run. It does not say much, and the
module on library objects shows how to make a class print something more useful. Then `Account.deposit(ada, 5)`
and `ada.deposit(5)` do the same thing, so the balance goes from 50 to 60.

<TryThis>

- Add a third account `cy = Account("Cy", 0)` to the step-through (**Edit code**), deposit into it, and
  watch a third object appear.
- In the first example, print `bob.owner` at the end, then change `ada.owner`
  to `"Ada L."` and print both owners again.
- Replace `ada.deposit(20)` with `Account.deposit(ada, 20)` and see that nothing changes.

</TryThis>

## Common mistakes

- **Forgetting `self` in the parameter list.** With `def deposit(amount):`, the call `ada.deposit(20)`
  passes two values (`ada` and `20`) to a function with one parameter:
  `TypeError: Account.deposit() takes 1 positional argument but 2 were given`.
- **Writing `balance = balance` instead of `self.balance = balance`.** That only assigns the parameter to
  itself. The object gets no attribute, and the value is lost when `__init__` ends. Later
  `ada.balance` fails with `AttributeError: 'Account' object has no attribute 'balance'`.
- **Leaving out `self.` when reading an attribute inside a method.** `print(balance)` looks for a normal
  name, not for the attribute: `NameError: name 'balance' is not defined. Did you mean: 'self.balance'?`. Write `self.balance`.
- **Calling the class without the arguments `__init__` needs.** `Account("Ada")` fails with
  `TypeError: Account.__init__() missing 1 required positional argument: 'balance'`. The arguments of the
  call go to `__init__` after `self`.

**Takeaway:** A `class` defines a blueprint, and calling it makes an instance. `__init__` runs
automatically on the new object, and `self` is that object: `self.balance = balance` gives it an attribute.
Methods are functions in the class with `self` first, and `ada.deposit(20)` means `Account.deposit(ada, 20)`.
Every instance keeps its own attributes. Class names use `CapWords`.
