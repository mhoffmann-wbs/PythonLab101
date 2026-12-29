// The Python the module shows and runs. `inheritance-isinstance.test.ts` runs it in .venv and pins
// the output the text describes.

const classes = String.raw`class Shape:
    def __init__(self, name):
        self.name = name

    def area(self):
        return 0

    def describe(self):
        return "a " + self.name


class Square(Shape):
    def __init__(self, side):
        super().__init__("square")
        self.side = side

    def area(self):
        return self.side * self.side
`;

export default {
	kinds:
		classes +
		String.raw`

sq = Square(3)
print(isinstance(sq, Square))
print(isinstance(sq, Shape))
print(type(sq) is Shape)
print(issubclass(Square, Shape))
print(isinstance(sq, object))`,
	noSuper: String.raw`class Shape:
    def __init__(self, name):
        self.name = name

    def describe(self):
        return "a " + self.name


class Square(Shape):
    def __init__(self, side):
        self.side = side


sq = Square(3)
print(sq.side)
print(sq.describe())`,
	typo: String.raw`class Shape:
    def area(self):
        return 0


class Square(Shape):
    def __init__(self, side):
        self.side = side

    def aera(self):
        return self.side * self.side


print(Square(3).area())`,
	family: String.raw`import json

try:
    json.loads("{")
except ValueError as error:
    print(type(error).__name__)
print(issubclass(json.JSONDecodeError, ValueError))`,
	predict: String.raw`class Animal:
    def sound(self):
        return "..."

    def speak(self):
        return "I say " + self.sound()


class Dog(Animal):
    def sound(self):
        return "woof"


print(Dog().speak())
print(Animal().speak())`
};
