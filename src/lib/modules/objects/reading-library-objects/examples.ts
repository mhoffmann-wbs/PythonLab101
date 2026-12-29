// The Python the module shows and runs. `reading-library-objects.test.ts` runs it in .venv and pins
// the output the text describes.

export default {
	show: String.raw`from collections import Counter
from datetime import date, timedelta
from pathlib import Path


class Box:
    pass


print(Counter("aab"))
print(date(2026, 3, 14))
print(timedelta(days=2))
print(Path("data") / "notes.txt")
print(Box())`,
	repr: String.raw`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Point(x={self.x}, y={self.y})"


p = Point(1, 2)
print(p)
print([p])
print(f"{p!r}")`,
	str: String.raw`class Temperature:
    def __init__(self, degrees):
        self.degrees = degrees

    def __repr__(self):
        return f"Temperature({self.degrees})"

    def __str__(self):
        return f"{self.degrees} degrees"


t = Temperature(21)
print(t)
print(repr(t))
print([t])`,
	model: String.raw`class MeanModel:
    def fit(self, values):
        self.mean_ = sum(values) / len(values)
        return self

    def predict(self, n):
        return [self.mean_] * n


data = [2, 4, 6]
model = MeanModel()
model.fit(data)
print(model.mean_)
print(model.predict(2))
print(model.fit(data) is model)
print(MeanModel().fit(data).predict(2))`,
	explore: String.raw`class MeanModel:
    def fit(self, values):
        self.mean_ = sum(values) / len(values)
        return self

    def predict(self, n):
        return [self.mean_] * n


model = MeanModel().fit([2, 4, 6])
print(type(model))
print([name for name in dir(model) if not name.startswith("_")])
print(vars(model))
print(hasattr(model, "mean_"), hasattr(model, "median_"))
print(getattr(model, "median_", "unknown"))`,
	predict: String.raw`class Pair:
    def __init__(self, a, b):
        self.a = a
        self.b = b

    def __repr__(self):
        return f"Pair({self.a!r}, {self.b!r})"


p = Pair(1, "x")
print(p)
print([p, p])`
};
