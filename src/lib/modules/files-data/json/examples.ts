// The Python the module shows and runs. `json.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	loads: String.raw`import json

text = (
    '{"city": "Oslo", "temp": -3.5, "snow": true, '
    '"wind": null, "days": [1, 2]}'
)
data = json.loads(text)
print(data)
print(type(data["temp"]), type(data["days"]))
print(data["snow"] is True, data["wind"] is None)`,
	dumps: String.raw`import json

data = {"city": "Oslo", "snow": True, "wind": None, "days": [1, 2]}
print(json.dumps(data))
print(json.dumps(data, indent=2))`,
	roundtrip: String.raw`import json

data = {1: "one", "pair": (3, 4)}
text = json.dumps(data)
print(text)
print(json.loads(text))`,
	load: String.raw`import json

with open("settings.json", encoding="utf-8") as f:
    settings = json.load(f)
print(settings["volume"])
settings["volume"] = 9
settings["muted"] = True

with open("settings.json", "w", encoding="utf-8") as f:
    json.dump(settings, f, indent=2)`,
	invalid: String.raw`import json

text = "{'volume': 7}"
try:
    settings = json.loads(text)
except json.JSONDecodeError as error:
    print("Not valid JSON:", error)
    settings = {}
print(settings)`,
	predict: String.raw`import json

text = '[1, "2", [3.0, null], {"ok": false}]'
items = json.loads(text)
print(items[2][1])
print(items[3]["ok"])
print(len(items))
print(json.dumps(items[2]))`,
	umlauts: String.raw`import json

city = {"name": "München", "price": "5 €"}
print(json.dumps(city))
print(json.dumps(city, ensure_ascii=False))`
};
