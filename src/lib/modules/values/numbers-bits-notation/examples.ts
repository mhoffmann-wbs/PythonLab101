// The Python the module shows and runs. `numbers-bits-notation.test.ts` runs it in .venv and pins the
// output the text describes.

export default {
	flags: String.raw`read = 0b100
write = 0b010
execute = 0b001
permissions = read | write
print(permissions, bin(permissions))
print(permissions & write)
print(permissions & execute)
print(permissions ^ write)`,
	predict: String.raw`print(6 & 3)
print(6 | 3)
print(6 ^ 3)`
};
