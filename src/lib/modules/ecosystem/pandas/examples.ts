// The Python the module shows and runs. `pandas.test.ts` runs it in .venv and pins the output the
// text describes.

export default {
	table: String.raw`import pandas as pd

sales = pd.DataFrame(
    {
        "day": ["Mon", "Tue", "Wed", "Thu", "Fri"],
        "drink": ["coffee", "tea", "coffee", "coffee", "tea"],
        "cups": [12, 7, 15, 9, 11],
    }
)
print(sales)`,
	column: String.raw`import pandas as pd

sales = pd.DataFrame(
    {
        "day": ["Mon", "Tue", "Wed", "Thu", "Fri"],
        "drink": ["coffee", "tea", "coffee", "coffee", "tea"],
        "cups": [12, 7, 15, 9, 11],
    }
)
print(sales["cups"])
print(sales["cups"].mean())`,
	filter: String.raw`import pandas as pd

sales = pd.DataFrame(
    {
        "day": ["Mon", "Tue", "Wed", "Thu", "Fri"],
        "drink": ["coffee", "tea", "coffee", "coffee", "tea"],
        "cups": [12, 7, 15, 9, 11],
    }
)
print(sales["cups"] > 10)
print(sales[sales["cups"] > 10])`,
	group: String.raw`import pandas as pd

sales = pd.DataFrame(
    {
        "day": ["Mon", "Tue", "Wed", "Thu", "Fri"],
        "drink": ["coffee", "tea", "coffee", "coffee", "tea"],
        "cups": [12, 7, 15, 9, 11],
    }
)
print(sales.groupby("drink")["cups"].sum())`,
	readCsv: String.raw`import pandas as pd

rentals = pd.read_csv("rentals.csv")
print(rentals)
print(rentals.shape)
print(rentals["bikes"].sum())`,
	predict: String.raw`import pandas as pd

rentals = pd.read_csv("rentals.csv")
busy = rentals[rentals["bikes"] > 10]
print(len(busy))
print(busy["day"].tolist())`
};
