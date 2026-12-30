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

A list holds many things in order, a dict holds values under names. Real data needs both at once:
a shelf of books, where each book has a title, a year and a rating. Containers can hold other
containers, so you nest them. The most common shape is a **list of dicts**, a table of **records**:
each dict is one record (one row), the keys are the columns, and every record has the same keys.
Data from the web (JSON) and tables of data have this very shape, and later chapters read such
data from files.

## A list of dicts

<PythonPanel code={examples.books} />

The list is written over several lines, one dict per line; Python allows that inside brackets. Two
steps reach a value: `books[1]` picks the second record, a dict, and `["title"]` then picks a field
of that dict, so `books[1]["title"]` is `Emma`. Read it from left to right, like `grid[row][col]`
in a list of lists. See <DocLink doc="reference:subscriptions" />
and <DocLink doc="tutorial:dictionaries" />.

The program prints `Emma`, then one line per book (`Dune 1965`, `Emma 1815`, `Ulysses 1922`).
Looping over the list gives one record per round, so `book["title"]` works inside the loop.
The list comprehension with a condition on a field keeps the titles of the well-rated books and
prints `['Dune', 'Ulysses']`, see <DocLink doc="tutorial:list-comprehensions" />.
The last loop **totals** a field: `total` starts at `0` and adds every rating, ending at `12`, and
`total / len(books)` prints the average, `4.0`.

<Predict code={examples.predict} output={"[{'n': 10}, {'n': 20}]\n"}>

The loop variable `row` is one record per round, and `row["n"] = row["n"] * 10` sets a field of it.
What does the final `print` show?

</Predict>

## One dict, two names

Memory shows what a list of dicts really is: the list does not contain the dicts, it **points** to
them. Each record is its own dict object, and the list holds an arrow to each. So taking a record
out of the list gives another name for the same dict, not a copy. Press → or **Play** and watch
the arrows.

<StepPlayer spec={specs.records} trace={traces.traces.records} />

Watch these steps:

- After the first statement there is one list and **two** separate dicts, and the list has an
  arrow to each. `books[1]["title"]` follows the second arrow and then the key `title`.
- `record = books[0]` creates no new dict. `record` points to the same dict as the first slot of
  the list.
- `record["rating"] = 5` changes that dict, so `books[0]["rating"]` now prints `5`: the list was
  never touched, but the dict it points to was. This is the aliasing from lists, one level
  deeper.
- The loop gives `book` the first dict, then the second, which makes the total `5 + 3 = 8`.

<TryThis>

- Click **Edit code**, add the line `books.append({"title": "Ulysses", "rating": 5})` before
  `total = 0` and run the steps again. A third dict appears in memory, and the total becomes
  `13`.
- In the Python panel above, change `>= 4` to `>= 3` and run it. The list of good titles now has
  all three books.

</TryThis>

## A dict of lists

The other direction works the same way: a dict whose values are lists, for example a course name
and the people in it.

<PythonPanel code={examples.groups} />

`groups["a"]` is the list under the key `a`, so `groups["a"].append("Di")` adds to that list
in place. The program prints `{'a': ['Ann', 'Bo', 'Di'], 'b': ['Cy']}`, then `3`, then `Cy`.
`groups["b"][0]` is the first item of the list under `b`. Any depth works: read each level
left to right, one `[...]` per step.

Sorting a list of records by one of their keys, say the books by year, needs one more tool:
`sorted` has to be told which value of each dict to compare. That is a function you hand to
`sorted` as `key=`, and chapter 12 shows how: `sorted(books, key=lambda book: book["year"])`.

## Grouping records

A dict of lists is also what you build when you **group** records: all names per city, all sales
per day. Start with an empty dict. For each record, take the value to group by, make an empty list
the first time that value turns up, and append to its list:

<StepPlayer spec={specs.grouping} trace={traces.traces.grouping} />

Watch these steps:

- For Ann, `city` is `'Oslo'`, which is not yet a key, so `by_city["Oslo"] = []` creates a new,
  empty list in memory, and `append` puts `'Ann'` in it.
- For Bo, `'Rome'` is new too, and a second list appears.
- For Cy, `'Oslo'` is already a key: the ▶ skips the line with `[]`, and `'Cy'` goes into the
  existing list, next to `'Ann'`.

The program prints `{'Oslo': ['Ann', 'Cy'], 'Rome': ['Bo']}`. With the groups built, a loop over
`items()` summarises each one:

<PythonPanel code={examples.grouping} />

The last two lines are `Oslo 2 ['Ann', 'Cy']` and `Rome 1 ['Bo']`. The pandas library, in the
chapter on the Python ecosystem, does this split-and-summarise in a single step called `groupby`; this loop is what
it does for you.

## Common mistakes

- **A key that is not there.** `books[1]["titel"]` stops with `KeyError: 'titel'`, and so does
  `groups["c"].append("Di")` with `KeyError: 'c'`. Check the key and its spelling, or test with
  `in` first.
- **Appending before the list exists.** Without the `if city not in by_city:` lines,
  `by_city[city].append(...)` stops with `KeyError: 'Oslo'` for the very first record: there is no
  list to append to yet.
- **Using a key on the list.** `books["title"]` gives
  `TypeError: list indices must be integers or slices, not str`. The list wants a position, the
  dict inside wants the key: `books[0]["title"]`.
- **Thinking `record = books[0]` copies.** Changing `record` changes the record in the list too.
- **One dict repeated.** `rows = [{"n": 0}] * 2` makes a list that points twice to the **same**
  dict, so `rows[0]["n"] = 1` also changes `rows[1]`: both print `{'n': 1}`. Build each record
  on its own.
- **Records with different keys.** If one dict says `"rating"` and another `"score"`, a loop over
  `book["rating"]` fails on the second. Give every record the same keys.

**Takeaway:** Containers nest: a list of dicts is a table with one dict per record and the same
keys in each, and a dict of lists groups items under names:
make an empty list the first time a key turns up, then append. Read from left to right, one
`[...]` per level (`books[1]["title"]`). The outer container holds arrows to the inner objects,
so a record taken out of a list is the same dict, and changing it changes the list's content.
