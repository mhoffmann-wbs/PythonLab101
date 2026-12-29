<script>
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import DocLink from '#lib/ui/DocLink.svelte';
	import Predict from '#lib/ui/Predict.svelte';
	import TryThis from '#lib/ui/TryThis.svelte';
	import examples from './examples.ts';
</script>

Your program should show today's weather in Berlin. The data is not on your computer: a weather service
keeps it on a server somewhere, and your program has to ask for it. Every time you open a web page, your
browser does exactly that. **HTTP** is the set of rules for this conversation. Your program sends a
**request** to an address, a **URL** such as `https://api.example.com/weather?city=Berlin`, and the
server sends back a **response**. The package **requests** does the asking for you in a single line.

requests is not part of the standard library. It is a **third-party package**: other people write it, and
you install it from PyPI with `python -m pip install requests` in a terminal. Its own documentation is at
requests.readthedocs.io. The standard library has a tool for the same job, <DocLink
doc="lib:urllib.request" />, but it needs more lines for the same result, which is why almost everyone
reaches for requests.

## A request and its response

A response carries two things you will use all the time. The **status code** is a number that tells you
how it went: `200` means "OK, here is your data", `404` means "there is nothing at this address". The
**body** is the data itself. Many web services, called **APIs** (a way for programs to talk to a service),
send their data as **JSON**, a text format that looks like Python dictionaries and lists. `.json()` turns
that text into real Python objects:

```python
import requests

response = requests.get("https://api.example.com/weather?city=Berlin")
print(response.status_code)
if response.status_code == 200:
    data = response.json()
    print(data["temp"])
```

- `requests.get(url)` sends the request and returns the response object. `get` is the kind of request
  that asks for data.
- `response.status_code` is the number: `200` if all went well.
- `response.json()` converts the body into a dictionary or a list. From there on you work with what you
  know: `data["temp"]`.

This block is only shown, not run: the Python panels on this page cannot reach other websites. On your
own computer, with a real URL, it would print `200` and then the temperature.

## Reading the JSON

What you can run here is the second half: the JSON text such a service sends back, as a string, turned into
Python objects. The standard library does that with <DocLink doc="json.loads" /> (`loads` is "load from
string"). Behind `response.json()` it is the same step.

<PythonPanel code={examples.parse} />

- `json.loads(text)` returns a dictionary here, because the JSON text starts with a curly brace.
- `data["city"]` and `data["temp"]` read values by key, `18.5` arrives as a float.
- `data["tags"][0]` goes into the list: `rain`. `data["wind"]["speed"]` goes into the dictionary inside
  the dictionary: `12`. This is the nested data you know from the chapters on dictionaries and JSON files:
  one square bracket per level.

<Predict code={examples.predict} output={'True\n5\n'}>

JSON writes `true` in lower case. What do these two lines print after `json.loads` has turned the text
into Python?

</Predict>

<TryThis>

- Print `list(data)` for the dictionary `{"city": "Berlin", "temp": 18.5}`. It lists the keys:
  `['city', 'temp']`. When you meet a new API, looking at the keys is the first thing to do.
- Calculate with a value: `data["temp"] * 2` is `37.0`. The values arrive as real numbers, not as text.

</TryThis>

## Common mistakes

- **Single quotes in JSON.** JSON only allows double quotes. `json.loads("{'a': 1}")` stops with
  `json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)`.
- **A key that is not there.** `data["b"]` on `{"a": 1}` stops with `KeyError: 'b'`. Print the keys first, as
  above.
- **Not checking the status code.** A `404` or an error response has no weather in it. Check
  `response.status_code == 200` before you read `response.json()`.
- **Forgetting that the top level can be a list.** `json.loads('[1, 2]')` gives the list `[1, 2]`, so you
  index it with a number, not a key.

**Takeaway:** requests sends an HTTP request to a URL: `requests.get(url)`. `response.status_code` tells you
how it went (`200` is OK, `404` is not found), and `response.json()` turns a JSON body into dictionaries and
lists that you read with square brackets. Check the status first. The standard library has
`urllib.request` for the same job, but requests is the friendlier choice.
