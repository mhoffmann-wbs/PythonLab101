// The Python the module shows and runs. `nested-lists.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	seats: String.raw`seats = [
    ["free", "taken", "free"],
    ["taken", "taken", "free"],
]
print(seats[1][0])
seats[0][2] = "taken"
print(seats[0])

taken = 0
for row in seats:
    for seat in row:
        if seat == "taken":
            taken += 1
print(f"{taken} of 6 seats taken")`,
	predict: String.raw`board = [[0] * 3] * 3
board[0][0] = 1
print(board)`,
	fixed: String.raw`board = []
for _ in range(3):
    row = [0] * 3
    board.append(row)
board[0][0] = 1
print(board)`,
	copied: String.raw`grid = [[1, 2], [3, 4]]
copied = grid.copy()
copied[0][0] = 99
copied.append([5, 6])
print(grid)
print(copied)`,
	deep: String.raw`import copy

grid = [[1, 2], [3, 4]]
deep = copy.deepcopy(grid)
deep[0][0] = 99
print(grid)
print(deep)`
};
