import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';
import files from './files.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis tasks.
const out = (code: string, f?: Record<string, string>) => runProgram(code, { files: f }).stdout;
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
const setup = examples.column.split('print(')[0];

describe.skipIf(!hasVenvPython())('ecosystem/pandas (Python in .venv)', () => {
	it('table panel: the DataFrame with the index 0..4 on the left', () => {
		expect(out(examples.table)).toBe(
			'   day   drink  cups\n' +
				'0  Mon  coffee    12\n' +
				'1  Tue     tea     7\n' +
				'2  Wed  coffee    15\n' +
				'3  Thu  coffee     9\n' +
				'4  Fri     tea    11\n'
		);
	});

	it('column panel: a Series with its index and name, then the mean', () => {
		expect(out(examples.column)).toBe(
			'0    12\n1     7\n2    15\n3     9\n4    11\nName: cups, dtype: int64\n10.8\n'
		);
	});

	it('filter panel: the mask, then the rows where it is True keep their index', () => {
		expect(out(examples.filter)).toBe(
			'0     True\n1    False\n2     True\n3    False\n4     True\nName: cups, dtype: bool\n' +
				'   day   drink  cups\n' +
				'0  Mon  coffee    12\n' +
				'2  Wed  coffee    15\n' +
				'4  Fri     tea    11\n'
		);
	});

	it('group panel: cups per drink', () => {
		expect(out(examples.group)).toBe(
			'drink\ncoffee    36\ntea       18\nName: cups, dtype: int64\n'
		);
	});

	it('readCsv panel: the file as a table, its shape and the sum', () => {
		expect(out(examples.readCsv, files.rentals)).toBe(
			'   day station  bikes\n' +
				'0  Mon    Park     14\n' +
				'1  Tue    Park      9\n' +
				'2  Wed    Lake     12\n' +
				'3  Thu    Lake      6\n' +
				'4  Fri    Park     11\n' +
				'(5, 3)\n' +
				'52\n'
		);
	});

	it('Predict output', () => {
		expect(out(examples.predict, files.rentals)).toBe("3\n['Mon', 'Wed', 'Fri']\n");
	});

	it('TryThis: the mean of cups is 10.8, the other columns, the mean per drink', () => {
		expect(out(setup + 'print(sales["cups"].max(), sales["cups"].min())\n')).toBe('15 7\n');
		expect(out(setup + 'print(sales[sales["drink"] == "tea"])\n')).toBe(
			'   day drink  cups\n1  Tue   tea     7\n4  Fri   tea    11\n'
		);
		expect(out(setup + 'print(sales.groupby("drink")["cups"].mean())\n')).toBe(
			'drink\ncoffee    12.0\ntea        9.0\nName: cups, dtype: float64\n'
		);
	});

	it('mistakes: and on Series, & with parentheses, a missing column, the type', () => {
		expect(lastLine(setup + 'print(sales[sales["cups"] > 10 and sales["cups"] < 14])\n')).toBe(
			'ValueError: The truth value of a Series is ambiguous. Use a.empty, a.bool(), a.item(), a.any() or a.all().'
		);
		expect(out(setup + 'print(sales[(sales["cups"] > 10) & (sales["cups"] < 14)])\n')).toBe(
			'   day   drink  cups\n0  Mon  coffee    12\n4  Fri     tea    11\n'
		);
		expect(lastLine(setup + 'print(sales["Cups"])\n')).toBe("KeyError: 'Cups'");
		expect(lastLine(setup + 'print(sales["cups"]["day"])\n')).toBe("KeyError: 'day'");
		expect(out(setup + 'print(type(sales["cups"]))\n')).toBe("<class 'pandas.Series'>\n");
		expect(out(setup + 'print(type(sales))\n')).toBe("<class 'pandas.DataFrame'>\n");
		expect(lastLine('import pandas as pd\n\nprint(pd.read_csv("nothing.csv"))\n')).toContain(
			'FileNotFoundError'
		);
		expect(out(setup + 'sales[sales["cups"] > 10]\nprint(len(sales))\n')).toBe('5\n');
	});
});
