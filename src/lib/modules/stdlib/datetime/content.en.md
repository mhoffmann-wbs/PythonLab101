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

A library lends you a book on 28 December and wants it back after 21 days. Which day is that? How
many days are left if today is 4 January? Counting this by hand means remembering how long each
month is, and that February sometimes has 29 days. The standard library module `datetime` does it
for you (see <DocLink doc="lib:datetime" />). You load what you need with `import`, as in the
previous modules. The module has the same name as one of its own types, so be careful with the
names, which the section on times below returns to.

## A date and its parts

`date(2026, 12, 28)` makes a value of type **date**: a day in the calendar, written as year, month
and day. It is not text and not a number, it is a value of its own, and it has its own
**attributes**: named parts you read with a dot, as in `day.year`. Its **methods** are functions
that belong to the value, called with a dot too, as in `day.weekday()`. The type is described in <DocLink doc="datetime.date" />.

- `day.year`, `day.month` and `day.day` give the parts as whole numbers.
- `day.weekday()` gives the day of the week as a number where **Monday is 0** and Sunday is 6.
  `day.isoweekday()` counts from 1 instead, so Monday is 1 and Sunday is 7.
- `print(day)` shows a date as `2026-12-28`, year first. `repr(day)` shows how to build it again:
  `datetime.date(2026, 12, 28)`.

<PythonPanel code={examples.parts} />

The output is `2026-12-28`, then `datetime.date(2026, 12, 28)`, then `2026 12 28`, then `0 1`:
28 December 2026 is a Monday.

## Adding and subtracting days

A length of time is its own type, a **timedelta** (the difference between two points in time).
`timedelta(days=21)` is 21 days. It is described in <DocLink doc="datetime.timedelta" />. Two
rules cover most of what you need:

- a date plus a timedelta is a **date**: `borrowed + timedelta(days=21)` is the due date.
- a date minus a date is a **timedelta**. Its `.days` attribute is the number of days between
  them, as a whole number.

Dates are compared with `<`, `>`, `==` and the other comparison operators: the earlier date is the
smaller one. Press → or **Play** to follow a loan.

<StepPlayer spec={specs.loan} trace={traces.traces.loan} />

Watch these steps:

- `from datetime import date, timedelta` makes two names that point at the two **types**, `date`
  and `timedelta`. They are objects like any other, drawn in memory.
- `borrowed` and `loan` point at a date and a timedelta. Neither is a number or a piece of text.
- `borrowed + loan` builds a **new** date, 18 January 2027. `borrowed` still points at 28 December:
  dates cannot be changed, so an addition always makes a new one. `print(due)` shows
  `2027-01-18`.
- `due - today` builds a timedelta of 14 days, and `left.days` is `14`. As a whole timedelta,
  `print(left)` shows `14 days, 0:00:00`.
- `today < due` is `True`: 4 January comes before 18 January.

## Dates as text, and back

A date prints year first. For other layouts, `strftime` (**str**ing **f**rom **time**) takes a
format with codes that stand for parts of the date: `%d` the day, `%m` the month and `%Y` the year
with four digits, so `"%d.%m.%Y"` gives `28.12.2026`. The codes are listed in <DocLink doc="datetime.strftime" />. `isoformat()` gives the standard year-first text, and
`date.fromisoformat("2026-12-28")` goes the other way: from that text to a date. The same codes
work after a colon inside an f-string.

<PythonPanel code={examples.text} />

The output is `28.12.2026`, `2026-12-28`, `True` (the two dates are equal) and
`Due on 28.12.2026`.

## Impossible dates

Python checks that a date exists. `date(2027, 2, 29)` stops with
`ValueError: day 29 must be in range 1..28 for month 2 in year 2027`, a <DocLink doc="ValueError" />:
the right type, but a value that makes no sense. Leap years are handled for you:

<PythonPanel code={examples.invalid} />

The first line prints `2028-02-29`, because 2028 is a leap year. The second line stops with the
error above.

## Times of day, and now

A date has no hour. For a time of day there is the type `datetime`, built as
`datetime(2026, 12, 28, 9, 30)` (year, month, day, hour, minute). Note that the module and this
type are both called `datetime`: `from datetime import datetime` takes the type out of the module.

<PythonPanel code={examples.clock} />

It prints `2026-12-28 09:30:00`, then `9 30`, then `True` (`.date()` cuts away the time), then
`09:30`.

To ask for the current moment, use `date.today()` or `datetime.now()`. The result depends on when
you run it, so the panel below has no fixed output. Run it more than once.

<PythonPanel code={examples.now} />

<Predict code={examples.predict} output={"29\n2028-02-29\nFalse\n"}>

Two dates in 2028, one on 1 March and one on 1 February. What do the three lines print: how many
days lie between them, which date comes one day before 1 March, and is `b > a`?

</Predict>

<TryThis>

- Click **Edit code** in the step-through and change `timedelta(days=21)` to `timedelta(days=14)`.
  The due date becomes `2027-01-11` and `left.days` is `7`.
- Change `date(2027, 1, 4)` to `date(2027, 1, 30)`. The book is late: `left.days` is `-12`
  (a negative timedelta) and the last line prints `False`.

</TryThis>

## Common mistakes

- **Building a date from text with `date("2026-12-28")`.** Text is not a date: that line stops with
  `TypeError: 'str' object cannot be interpreted as an integer`. Use
  `date.fromisoformat("2026-12-28")`, or numbers, `date(2026, 12, 28)`.
- **Writing a leading zero.** Write `date(2026, 5, 8)` and not `date(2026, 05, 08)`: a number
  with a leading zero is a `SyntaxError` in Python.
- **Forgetting that Monday is 0.** `weekday()` starts at 0, `isoweekday()` at 1.
- **Mixing up the two imports.** After `import datetime`, the name `datetime` is the module, so
  `datetime.now()` stops with `AttributeError: module 'datetime' has no attribute 'now'` and
  `date(2026, 12, 28)` with `NameError: name 'date' is not defined`. Take the names you need out of
  the module with `from datetime import date, datetime`.
- **Expecting a number from a subtraction.** `due - today` is a timedelta. Add `.days` to get the
  whole number of days.

**Takeaway:** `date(year, month, day)` makes a date with `.year`, `.month` and `.day`. A date plus
a `timedelta` is a date, a date minus a date is a `timedelta` whose `.days` counts the days. Dates
compare with `<`, print year first, and `strftime` and `fromisoformat` convert to and from text.
Impossible dates are a `ValueError`.
