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

A list is made to change: you add a song, cross a task off, swap an entry. An object that can be
changed after it was made is called **mutable**, and a list is mutable (a number or a piece of
text is not). Changing a list **in place** keeps the same list object and alters what is inside.
That sounds harmless, until two names point to the same list.

## The ways to change a list

Each of these changes the list itself. Most are **methods**, functions that belong to an object and
are called with a dot, like `tasks.append("sleep")`. The methods are described
in <DocLink doc="tutorial:more-on-lists" />.

- `tasks[1] = "bake"` replaces the item at index 1. The index has to exist already.
- `append(x)` adds `x` at the end, `insert(i, x)` adds it before index `i`, and `extend(other)`
  adds every item of another list at the end.
- `remove(x)` deletes the first item equal to `x`.
- `pop()` deletes the last item and gives it back; `pop(i)` does the same for index `i`.
- `del tasks[1]` deletes the item at an index, without giving it back.
  See <DocLink doc="tutorial:del" />.

<PythonPanel code={examples.methods} />

The output is `['wash', 'sleep', 'walk']` and then `nap stretch`. Step by step, `tasks` goes from
`['wash', 'cook', 'read']` to `['wash', 'bake', 'read']` and, after `append`, to
`['wash', 'bake', 'read', 'sleep']`. `insert(0, "stretch")` puts `stretch` in front, `extend` adds
`walk` and `nap`, and `remove("read")` takes out `read`. `pop()` returns the last item, `nap`, and
`pop(0)` returns the first, `stretch`; both leave the list. `del tasks[1]` removes `bake`. Run it
and add a `print(tasks)` after any line to follow the list.

<Predict code={examples.predict} output={"[1, 2, 3, 4]\n[1, 2, 3]\n"}>

`b = a` and `c = a[:]` both look like a copy. Then `b.append(4)` changes the list. What do the
two `print` lines show?

</Predict>

## Two names, one list, or a copy

`alias = playlist` does not copy the list. Assignment never copies an object: it makes the name
on the left point to the object on the right. So both names point to **one** list, and a change
made through either name is seen through the other. To get a second list you have to ask for one:
`playlist.copy()`, `list(playlist)` and `playlist[:]` each build a new list with the same items.
Press → or **Play** and watch the arrows.

<StepPlayer spec={specs.playlist} trace={traces.traces.playlist} />

Watch these steps:

- After `alias = playlist` there is still **one** list, with two arrows pointing at it. Nothing
  new was made.
- `alias.append("outro")` changes that one list, and `print(playlist)` shows `outro` although the
  code never touched `playlist` by name.
- `saved = playlist.copy()` creates a **second** list object with the same items. From here on
  `saved` has its own list.
- `playlist[0] = "opener"` changes the first list. `alias` sees it, `saved` does not: it still
  prints `['intro', 'song', 'outro']`.

Whether sharing is a feature or a trap depends on what you meant: it is useful when several names
should see one list, and a bug when you wanted an independent list. Functions, in a later chapter,
share a list in the same way.

<TryThis>

- Click **Edit code**, replace `alias = playlist` with `alias = playlist.copy()` and step through
  again. How many lists are there now, and what does the first `print` show?
- Change `alias.append("outro")` into `alias = alias + ["outro"]`. Does `playlist` change? The `+`
  builds a new list, and `alias` is just re-pointed to it while `playlist` keeps the old one.

</TryThis>

## `+=` changes the list, `+` makes a new one

For a number, `x += 1` is short for `x = x + 1`: a number can't change, so Python makes a new one and
moves the name. A list can change, and that makes a difference. `+=` on a list changes the list
**in place**, like `extend`. `plan = plan + ["thu"]` builds a **new** list and moves only the name
`plan`. With a second name on the list, you can see it. Press → or **Play**.

<StepPlayer spec={specs.plusEquals} trace={traces.traces.plusEquals} />

- `plan += ["wed"]` adds `wed` to the one list both names share. No new list appears, so `week`
  shows `wed` too, and `plan is week` is still `True`.
- `plan = plan + ["thu"]` builds a second list with four items and moves `plan` to it. `week` keeps
  the old list: it prints `['mon', 'tue', 'wed']`, and `plan is week` is now `False`.

## Common mistakes

- **Thinking `b = a` copies.** It makes a second name for one list, as above. Use `a.copy()`.
- **Saving the result of a changing method.** `append`, `insert`, `extend` and `remove` change
  the list and return `None`, so `items = items.append(3)` leaves `items` as `None`. Just write
  `items.append(3)`.
- **`remove` of something that is not there.** `[1].remove(2)` stops with
  `ValueError: list.remove(x): x not in list`. Check with `in` first if it may be missing.
- **`pop` from an empty list.** `[].pop()` gives `IndexError: pop from empty list`, and a
  too-large index gives `IndexError: pop index out of range`.
- **Assigning to an index that does not exist.** `items[3] = 0` on a one-item list gives
  `IndexError: list assignment index out of range`, and so does `del items[2]`. Use `append` to
  make the list longer.
- **`+=` with a text.** `items += "jam"` adds the characters one by one: `['milk', 'j', 'a', 'm']`,
  because `+=` takes the items of what it gets, and the items of a text are its characters. Write
  `items.append("jam")` or `items += ["jam"]`. (`items + "jam"` is a `TypeError` instead.)
- **Changing a list while looping over it.** Removing items inside `for item in items` skips
  items: looping over `[1, 2, 3, 4]` and removing each item leaves `[2, 4]`. Loop over a copy
  (`for item in items[:]`) or build a new list instead.

**Takeaway:** A list is mutable: `items[i] = x`, `append`, `insert`, `extend`, `remove`, `pop` and
`del` change it in place. `b = a` gives one list two names, so a change through either shows in
both. `a.copy()`, `list(a)` and `a[:]` make a new list. `a += [x]` changes the list in place,
`a = a + [x]` makes a new one.
