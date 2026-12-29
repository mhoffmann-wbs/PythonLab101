// The package `shop` the panels start with (name → text); the names with a slash are files in a folder.
export default {
	shop: {
		'shop/__init__.py': 'print("shop is loading")\n',
		'shop/prices.py': `def net_price(gross, rate=0.19):
    return round(gross / (1 + rate), 2)
`,
		'shop/stock.py': `items = {"tea": 12, "mug": 0}


def in_stock(name):
    return items.get(name, 0) > 0
`
	}
} satisfies Record<string, Record<string, string>>;
