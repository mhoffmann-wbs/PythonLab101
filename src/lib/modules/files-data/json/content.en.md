<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import StepPlayer from '#lib/viz/StepPlayer.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
	import files from './files.ts';
	import specs from './traces.ts';
	import traces from './traces.generated.json';
</script>

A recipe, a weather reading or the settings of a game are not flat: they have named fields, and some
fields hold lists. You already know how to hold such data in Python, as dicts and lists inside each
other (see the module on combining containers). **JSON** (JavaScript Object Notation) is the same
idea written as plain **text**, so that it can be saved in a file or sent to another program. Many
websites, apps and tools exchange data in this format, and the standard library module `json` turns
it into Python objects and back (see <DocLink doc="lib:json" />).

## What JSON looks like

JSON has only a few building blocks, and each one has a Python counterpart:

| JSON        | example            | Python           |
| ----------- | ------------------ | ---------------- |
| object      | `{"city": "Oslo"}` | `dict`           |
| array       | `[1, 2, 3]`        | `list`           |
| string      | `"Oslo"`           | `str`            |
| number      | `7` or `-3.5`      | `int` or `float` |
| true, false | `true`, `false`    | `True`, `False`  |
| null        | `null`             | `None`           |

The rules are strict: strings and the keys of an object use **double quotes** only, entries are
separated by commas with no comma after the last one, and the words `true`, `false` and `null` are
written in lower case.

## Text to Python: json.loads

`json.loads(text)` reads a JSON **string** and returns the Python object it describes
(<DocLink doc="json.loads" />; the `s` stands for string). The text below is Python's string with
single quotes around it, and the JSON inside uses double quotes.

<PythonPanel code={examples.loads} />

The first line prints the dict `{'city': 'Oslo', 'temp': -3.5, 'snow': True, 'wind': None, 'days': [1, 2]}`:
Python shows it with its own spelling, single quotes, `True` and `None`. The second line prints
`<class 'float'> <class 'list'>`, and both comparisons on the third line are `True`.

## Memory step-through

Press → or **Play** to follow a recipe from text to a dict, a change, and back to text.

<StepPlayer spec={specs.recipe} trace={traces.traces.recipe} />

Watch these steps:

- `text` holds one long string. It is only characters, nothing in it can be read by key yet.
- `json.loads(text)` builds new objects: a dict for the outer `{…}`, and a **list** for `[…]` that the
  `"items"` key points to. The numbers and short strings inside are drawn right in their entries. `recipe` points to the dict.
- `recipe["items"][0]` reads in two steps: the dict gives the list, the list gives `'flour'`. `print(first)` shows `flour`.
- `recipe["servings"] = 6` and `.append("eggs")` change the dict and the nested list in place. `text` is unchanged: it was
  only the starting point, and the objects no longer have any link to it.
- `json.dumps(recipe)` builds a **new string** from the current state. It shows `6` and the three items, and it is a
  `str` again, ready to be saved or sent.

## Python to text: json.dumps

`json.dumps(obj)` turns a Python object into a JSON string (<DocLink doc="json.dumps" />). `True`
becomes `true` and `None` becomes `null`, and strings get double quotes. Add `indent=2` to get a
readable, indented text over several lines.

<PythonPanel code={examples.dumps} />

The first output is one line, `{"city": "Oslo", "snow": true, "wind": null, "days": [1, 2]}`. The second
is the same data over several lines, each level indented by two spaces.

By default, `dumps` writes only plain English letters, digits and signs. Any other character, such as
an umlaut or the euro sign, becomes an **escape**: `\u` and the character's number in hexadecimal.
`ensure_ascii=False` keeps the characters as they are, which is easier to read:

<PythonPanel code={examples.umlauts} />

The first line is `{"name": "M\u00fcnchen", "price": "5 \u20ac"}`, the second
`{"name": "München", "price": "5 €"}`. Both are valid JSON, and `json.loads` turns either back into
the same dict. When you write such text to a file, open it with `encoding="utf-8"`.

## A round trip changes some things

Not every Python value has a JSON counterpart, so a trip to text and back can return something a
little different:

- JSON has **no tuple**, so a tuple is written as an array and comes back as a **list**.
- The keys of a JSON object are always **strings**, so the key `1` is written as `"1"` and comes back as the string `'1'`.

<PythonPanel code={examples.roundtrip} />

The text is `{"1": "one", "pair": [3, 4]}`, and the dict read back from it is
`{'1': 'one', 'pair': [3, 4]}`.

## JSON in files: json.load and json.dump

Files hold text, and JSON is text, so the two fit together. `json.load(f)` reads a JSON document from an open file
(<DocLink doc="json.load" />) and `json.dump(obj, f)` writes one (<DocLink doc="json.dump" />). Open the file with
the function <DocLink doc="open" /> in a `with` block as in the module on text files, and pass `encoding="utf-8"`. The panel
starts with a `settings.json` file. The program reads it, changes two values and writes it back with `indent=2`.

<PythonPanel code={examples.load} files={files.settings} />

It prints `7`, the old volume. Afterwards the file holds the new values over several lines, with `"volume": 9` and
`"muted": true`: mode `"w"` replaced the old content with the new text.

## Invalid text

If the text breaks a JSON rule, `json.loads` raises <DocLink doc="json.JSONDecodeError" />. Its message says what
is wrong and where. The error is a kind of <DocLink doc="ValueError" />, so `except ValueError` catches it too. This
is how a program can survive a broken file: catch the error and fall back to a default.

<PythonPanel code={examples.invalid} />

It prints `Not valid JSON: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)`
and then `{}`. Python's single quotes are not JSON.

<Predict code={examples.predict} output={"None\nFalse\n4\n[3.0, null]\n"}>

A JSON array with a number, a string, a nested array and an object, read with `json.loads`. What do the four
lines print? Look closely at what `null` becomes and how `dumps` writes it back.

</Predict>

<TryThis>

- In the step-through, click **Edit code** and add `"vegan": false` to the JSON text. After `json.loads`, `recipe` has a
  fourth entry, `'vegan': False`, and the last line prints `"vegan": false`.
- In the file example, change `json.dump(settings, f, indent=2)` to `json.dump(settings, f)`. The file is now one line.
- Put a comma after the last entry of the JSON text in `text` and read the error message.

</TryThis>

## Common mistakes

- **Single quotes in JSON text.** `{'volume': 7}` is valid Python but not JSON: `json.loads` raises `JSONDecodeError`
  with `Expecting property name enclosed in double quotes: line 1 column 2 (char 1)`. Use double quotes.
- **Python spelling inside JSON text.** `{"muted": True}` and `{"wind": None}` fail with `Expecting value`. In JSON text
  write `true` and `null`.
- **A trailing comma.** `{"a": 1,}` fails with `Illegal trailing comma before end of object`.
- **Mixing up `loads` and `load`, or `dumps` and `dump`.** The versions with `s` work with a **string**: `json.loads(text)`
  and `json.dumps(obj)`. The versions without `s` work with an open **file**: `json.load(f)` and `json.dump(obj, f)`.
- **Expecting a tuple or a number key back.** After a round trip you get a list and the key `'1'`.

**Takeaway:** JSON is nested data written as text, with objects, arrays, strings, numbers, `true`, `false` and `null`
that match `dict`, `list`, `str`, numbers, `True`, `False` and `None`. `json.loads(text)` and `json.dumps(obj)` convert
strings, `json.load(f)` and `json.dump(obj, f)` do the same with files. Tuples come back as lists and keys as strings,
and invalid text raises `JSONDecodeError`, a `ValueError`. `ensure_ascii=False` keeps umlauts readable.
