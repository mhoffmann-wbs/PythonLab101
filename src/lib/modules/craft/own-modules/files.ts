// Files the panels, the step-through and the Predict start with (name → text).
export default {
	prices: {
		'prices.py': `print("prices.py is loading")

VAT = 0.2


def with_vat(net):
    return round(net * (1 + VAT), 2)


def net_price(gross):
    return round(gross / (1 + VAT), 2)


if __name__ == "__main__":
    print("Testing prices.py")
    print(with_vat(50))
`
	},
	// A file named like a standard library module.
	shadow: {
		'statistics.py': `def average(values):
    return sum(values) / len(values)
`
	}
} satisfies Record<string, Record<string, string>>;
