// The Python the module shows and runs. `testing-and-debugging.test.ts` runs it in .venv and pins
// the output the text describes.

export default {
	buggy: String.raw`def word_count(text):
    return text.count(" ") + 1


assert word_count("one two three") == 3
assert word_count("hello") == 1
assert word_count("") == 0
print("All checks passed")`,
	fixed: String.raw`def word_count(text):
    return len(text.split())


assert word_count("one two three") == 3
assert word_count("hello") == 1
assert word_count("") == 0
assert word_count("a  b") == 2
assert word_count("   ") == 0
print("All checks passed")`,
	suite: String.raw`import unittest


def word_count(text):
    return len(text.split())


class WordCountTest(unittest.TestCase):
    def test_words(self):
        self.assertEqual(word_count("one two three"), 3)

    def test_empty(self):
        self.assertEqual(word_count(""), 0)

    def test_extra_spaces(self):
        self.assertEqual(word_count("a  b"), 2)

    def test_not_text(self):
        with self.assertRaises(AttributeError):
            word_count(5)


if __name__ == "__main__":
    unittest.main(verbosity=2)`,
	debug: String.raw`def average(prices):
    total = 0
    for i in range(1, len(prices)):
        total = total + prices[i]
        print(f"{i=} {total=}")
    return total / len(prices)


print(average([2, 4, 6]))`,
	predict: String.raw`total = 0
for n in [3, 5]:
    total = total + n
    print(f"{n=} {total=}")
print(f"{total * 2=}")`
};
