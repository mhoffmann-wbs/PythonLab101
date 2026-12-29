// The Python the module shows and runs. `requests.test.ts` runs it in .venv and pins the output the
// text describes. `get` is shown but never run: the panels cannot reach other websites.

export default {
	get: String.raw`import requests

response = requests.get("https://api.example.com/weather?city=Berlin")
print(response.status_code)
if response.status_code == 200:
    data = response.json()
    print(data["temp"])`,
	parse: String.raw`import json

text = (
    '{"city": "Berlin", "temp": 18.5, "tags": ["rain"],'
    ' "wind": {"speed": 12}}'
)
data = json.loads(text)
print(type(data))
print(data["city"], data["temp"])
print(data["tags"][0])
print(data["wind"]["speed"])`,
	predict: String.raw`import json

data = json.loads('{"ok": true, "items": [3, 5]}')
print(data["ok"])
print(data["items"][1])`,
	keys: String.raw`import json

data = json.loads('{"city": "Berlin", "temp": 18.5}')
print(list(data))
print(data["temp"] * 2)`
};
