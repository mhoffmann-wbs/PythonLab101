// The Python the module shows and runs. `args-kwargs.test.ts` runs it in .venv and pins the output
// the text describes.

export default {
	order: String.raw`def order(customer, *items, **options):
    print(customer, items, options)


order("Ana", "tea", "cake", table=4, paid=True)
order("Ana")

picked = ["soup", "bread"]
extras = {"table": 2}
order("Ben", *picked, **extras)`,
	predict: String.raw`def count(*args, **kwargs):
    print(len(args), len(kwargs))


count(1, 2, x=3)`
};
