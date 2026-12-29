// Chapter 11 missions: Objects & classes. A check is one expression; checks run one after the other
// in the program's globals, so `(c := StepCounter(1000))` in the first check keeps `c` for the next.
import type { Mission } from '../types.ts';

const stepCounter: Mission = {
	id: 'objects-step-counter',
	chapter: 'objects',
	kind: 'function',
	title: { en: 'A step counter', de: 'Ein Schrittzähler' },
	task: {
		en: `Write a class \`StepCounter\`. \`StepCounter(goal)\` makes a counter with a daily goal and no steps yet. The method \`walk(steps)\` adds steps to the ones walked so far, and \`left()\` returns how many steps are still missing to the goal, never less than \`0\`.

\`\`\`
counter = StepCounter(1000)
counter.walk(300)
counter.walk(500)
counter.left()  # 200
\`\`\``,
		de: `Schreib eine Klasse \`StepCounter\`. \`StepCounter(goal)\` erzeugt einen Zähler mit einem Tagesziel und noch keinen Schritten. Die Methode \`walk(steps)\` addiert Schritte zu den bisher gegangenen, und \`left()\` gibt zurück, wie viele Schritte bis zum Ziel noch fehlen, nie weniger als \`0\`.

\`\`\`
counter = StepCounter(1000)
counter.walk(300)
counter.walk(500)
counter.left()  # 200
\`\`\``
	},
	starter: String.raw`class StepCounter:
    def __init__(self, goal):
        self.goal = goal
        self.steps = 0

    def walk(self, steps):
        self.steps = steps

    def left(self):
        return self.goal - self.steps
`,
	solution: String.raw`class StepCounter:
    def __init__(self, goal):
        self.goal = goal
        self.steps = 0

    def walk(self, steps):
        self.steps += steps

    def left(self):
        return max(0, self.goal - self.steps)
`,
	hints: [
		{
			en: 'After `walk(300)` and `walk(500)` the starter has only 500 steps: `self.steps = steps` replaces the old number instead of adding to it.',
			de: 'Nach `walk(300)` und `walk(500)` hat das Startprogramm nur 500 Schritte: `self.steps = steps` ersetzt die alte Zahl, statt etwas dazuzuzählen.'
		},
		{
			en: '`self.steps += steps` adds to the attribute of this one object. For `left()`, think of what happens after 1200 steps with a goal of 1000.',
			de: '`self.steps += steps` zählt zum Attribut genau dieses Objekts dazu. Denk bei `left()` daran, was nach 1200 Schritten bei einem Ziel von 1000 passiert.'
		},
		{
			en: '`max(0, self.goal - self.steps)` gives the difference, or `0` once the goal is reached.',
			de: '`max(0, self.goal - self.steps)` gibt die Differenz, oder `0`, sobald das Ziel erreicht ist.'
		}
	],
	success: {
		en: 'Each counter keeps its own `goal` and `steps` on `self`, and every method call reads and changes exactly that object.',
		de: 'Jeder Zähler hält sein eigenes `goal` und `steps` über `self`, und jeder Methodenaufruf liest und ändert genau dieses Objekt.'
	},
	checks: [
		{ call: '(counter := StepCounter(1000)).left()', expect: '1000' },
		{ call: 'counter.walk(300)', expect: 'None' },
		{ call: 'counter.walk(500)', expect: 'None' },
		{ call: 'counter.left()', expect: '200' },
		{ call: 'counter.walk(400)', expect: 'None' },
		{ call: 'counter.left()', expect: '0' },
		{ call: 'StepCounter(50).left()', expect: '50' }
	]
};

const cart: Mission = {
	id: 'objects-cart',
	chapter: 'objects',
	kind: 'function',
	title: { en: 'Two shopping carts', de: 'Zwei Einkaufswagen' },
	task: {
		en: `The class \`Cart\` holds the items of a shopping cart: \`add(item)\` puts an item in, \`count()\` returns how many items the cart holds. Every cart must have **its own** items, but the starter mixes them up: a new cart already contains what was put into another one. Fix the class.

\`\`\`
mine = Cart()
mine.add("tea")
yours = Cart()
yours.count()  # 0
\`\`\``,
		de: `Die Klasse \`Cart\` hält die Artikel eines Einkaufswagens: \`add(item)\` legt einen Artikel hinein, \`count()\` gibt zurück, wie viele Artikel der Wagen enthält. Jeder Wagen muss **eigene** Artikel haben, aber das Startprogramm bringt sie durcheinander: Ein neuer Wagen enthält schon, was in einen anderen gelegt wurde. Repariere die Klasse.

\`\`\`
mine = Cart()
mine.add("tea")
yours = Cart()
yours.count()  # 0
\`\`\``
	},
	starter: String.raw`class Cart:
    items = []

    def add(self, item):
        self.items.append(item)

    def count(self):
        return len(self.items)
`,
	solution: String.raw`class Cart:
    def __init__(self):
        self.items = []

    def add(self, item):
        self.items.append(item)

    def count(self):
        return len(self.items)
`,
	hints: [
		{
			en: '`items = []` in the class body runs once, when the class is made. How many lists are there, then, for all carts together?',
			de: '`items = []` im Klassenkörper läuft einmal, wenn die Klasse entsteht. Wie viele Listen gibt es dann für alle Wagen zusammen?'
		},
		{
			en: 'There is one list, on the class, and `self.items` finds it from every cart. A list made in `__init__` is made once per new cart.',
			de: 'Es gibt eine Liste, an der Klasse, und `self.items` findet sie von jedem Wagen aus. Eine Liste, die in `__init__` entsteht, entsteht einmal pro neuem Wagen.'
		},
		{
			en: 'Remove `items = []` from the class body and add `def __init__(self):` with `self.items = []` inside.',
			de: 'Entferne `items = []` aus dem Klassenkörper und ergänze `def __init__(self):` mit `self.items = []` darin.'
		}
	],
	success: {
		en: 'A class variable exists once and every object shares it. Anything an object should own, a list above all, belongs on `self` in `__init__`.',
		de: 'Eine Klassenvariable gibt es einmal, und alle Objekte teilen sie. Alles, was einem Objekt allein gehören soll, vor allem eine Liste, gehört in `__init__` an `self`.'
	},
	checks: [
		{ call: '(mine := Cart()).add("tea")', expect: 'None' },
		{ call: '(yours := Cart()).count()', expect: '0' },
		{ call: 'yours.add("milk")', expect: 'None' },
		{ call: 'yours.add("rice")', expect: 'None' },
		{ call: 'yours.count()', expect: '2' },
		{ call: 'mine.count()', expect: '1' },
		{ call: 'mine.items', expect: "['tea']" }
	]
};

const shapes: Mission = {
	id: 'objects-shapes',
	chapter: 'objects',
	kind: 'function',
	title: { en: 'A square is a rectangle', de: 'Ein Quadrat ist ein Rechteck' },
	task: {
		en: `The class \`Rectangle\` is done: it has a width, a height, \`area()\` and a \`__repr__\`. Write the class \`Square\` as a **subclass** of \`Rectangle\`: \`Square(side)\` makes a rectangle whose width and height are both \`side\`, so it inherits \`area()\`. Give it its own \`__repr__\`, which returns the text \`Square(3)\` for a side of 3.

\`\`\`
Square(3).area()  # 9
Square(3)         # Square(3)
\`\`\``,
		de: `Die Klasse \`Rectangle\` ist fertig: Sie hat eine Breite, eine Höhe, \`area()\` und ein \`__repr__\`. Schreib die Klasse \`Square\` als **Unterklasse** von \`Rectangle\`: \`Square(side)\` erzeugt ein Rechteck, dessen Breite und Höhe beide \`side\` sind, sodass es \`area()\` erbt. Gib ihr ein eigenes \`__repr__\`, das für die Seitenlänge 3 den Text \`Square(3)\` zurückgibt.

\`\`\`
Square(3).area()  # 9
Square(3)         # Square(3)
\`\`\``
	},
	starter: String.raw`class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def __repr__(self):
        return f"Rectangle({self.width}, {self.height})"


class Square(Rectangle):
    def __init__(self, side):
        self.side = side
`,
	solution: String.raw`class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def __repr__(self):
        return f"Rectangle({self.width}, {self.height})"


class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)

    def __repr__(self):
        return f"Square({self.width})"
`,
	hints: [
		{
			en: 'In the starter, `Square(3).area()` raises an `AttributeError`: the inherited `area()` reads `self.width`, and nobody has set it.',
			de: 'Im Startprogramm löst `Square(3).area()` einen `AttributeError` aus: Das geerbte `area()` liest `self.width`, und niemand hat es gesetzt.'
		},
		{
			en: "`Square`'s own `__init__` replaces the one of `Rectangle`. Call the parent's `__init__` from it with `super().__init__(side, side)`.",
			de: 'Das eigene `__init__` von `Square` ersetzt das von `Rectangle`. Ruf darin das `__init__` der Elternklasse mit `super().__init__(side, side)` auf.'
		},
		{
			en: 'Without its own `__repr__`, a square shows as `Rectangle(3, 3)`. Add `def __repr__(self):` to `Square` with `return f"Square({self.width})"`.',
			de: 'Ohne eigenes `__repr__` zeigt sich ein Quadrat als `Rectangle(3, 3)`. Ergänze in `Square` `def __repr__(self):` mit `return f"Square({self.width})"`.'
		}
	],
	success: {
		en: '`Square` reuses everything `Rectangle` can do through `super().__init__` and overrides only what is different: its `__repr__`.',
		de: '`Square` nutzt über `super().__init__` alles, was `Rectangle` kann, und überschreibt nur, was anders ist: sein `__repr__`.'
	},
	checks: [
		{ call: 'Rectangle(2, 5).area()', expect: '10' },
		{ call: 'Square(3).area()', expect: '9' },
		{ call: 'isinstance(Square(3), Rectangle)', expect: 'True' },
		{ call: 'repr(Square(3))', expect: "'Square(3)'" },
		{ call: 'repr(Rectangle(2, 5))', expect: "'Rectangle(2, 5)'" }
	]
};

export default [stepCounter, cart, shapes];
