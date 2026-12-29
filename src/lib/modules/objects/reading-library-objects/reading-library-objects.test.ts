import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis
// tasks.
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);
const out = (code: string) => runProgram(code).stdout;

const MODEL = examples.model.split('\n\n\ndata')[0]!;

describe.skipIf(!hasVenvPython())('objects/reading-library-objects (Python in .venv)', () => {
	it('show: library objects print readable text, a plain instance prints its address', () => {
		const lines = out(examples.show).trimEnd().split('\n');
		expect(lines.slice(0, 4)).toEqual([
			"Counter({'a': 2, 'b': 1})",
			'2026-03-14',
			'2 days, 0:00:00',
			'data/notes.txt'
		]);
		expect(lines[4]).toMatch(/^<__main__\.Box object at 0x[0-9a-f]+>$/);
	});

	it('repr: print uses __repr__ when there is no __str__, containers and !r too', () => {
		expect(out(examples.repr)).toBe('Point(x=1, y=2)\n[Point(x=1, y=2)]\nPoint(x=1, y=2)\n');
	});

	it('str: print uses __str__, repr() and containers use __repr__', () => {
		expect(out(examples.str)).toBe('21 degrees\nTemperature(21)\n[Temperature(21)]\n');
	});

	it('library objects: str and repr differ for date, Path and Counter', () => {
		const code =
			'from datetime import date\nfrom pathlib import Path\n' +
			'today = date(2026, 3, 14)\nprint(today)\nprint(repr(today))\nprint([today])\n' +
			'print(repr(Path("data") / "notes.txt"))';
		expect(out(code)).toBe(
			"2026-03-14\ndatetime.date(2026, 3, 14)\n[datetime.date(2026, 3, 14)]\nPosixPath('data/notes.txt')\n"
		);
	});

	it('model: fit changes the object and returns self, chaining works', () => {
		expect(out(examples.model)).toBe('4.0\n[4.0, 4.0]\nTrue\n[4.0, 4.0]\n');
	});

	it('explore: type, dir, vars, hasattr, getattr', () => {
		expect(out(examples.explore)).toBe(
			"<class '__main__.MeanModel'>\n['fit', 'mean_', 'predict']\n{'mean_': 4.0}\nTrue False\nunknown\n"
		);
	});

	it('Predict output', () => {
		expect(out(examples.predict)).toBe("Pair(1, 'x')\n[Pair(1, 'x'), Pair(1, 'x')]\n");
	});

	it('TryThis: without fit there is no mean_, dir shows it after fit', () => {
		expect(
			out(
				`${MODEL}\n\nm = MeanModel()\nprint(hasattr(m, "mean_"))\nm.fit([1])\nprint(hasattr(m, "mean_"))`
			)
		).toBe('False\nTrue\n');
		const noStr = examples.str.replace(/\n {4}def __str__[\s\S]*?degrees"\n/, '\n');
		expect(out(noStr).split('\n')[0]).toBe('Temperature(21)');
	});

	it('TryThis: an unfitted model has no mean_ in dir or vars', () => {
		const unfitted = examples.explore.replace('.fit([2, 4, 6])', '');
		expect(out(unfitted).split('\n').slice(1, 4)).toEqual([
			"['fit', 'predict']",
			'{}',
			'False False'
		]);
	});

	it('mistakes', () => {
		const bad = 'class P:\n    def __repr__(self):\n        print("P")\n\nprint([P()])';
		expect(lastLine(bad)).toBe('TypeError: __repr__ returned non-string (type NoneType)');
		expect(lastLine(`${MODEL}\n\nMeanModel().mean_`)).toBe(
			"AttributeError: 'MeanModel' object has no attribute 'mean_'"
		);
		expect(out(`${MODEL}\n\nm = MeanModel()\nm.fit([1, 1])\nm.fit([10, 10])\nprint(m.mean_)`)).toBe(
			'10.0\n'
		);
		expect(out(`${MODEL}\n\nm = MeanModel().fit([2])\nprint(m.predict)`)).toMatch(
			/^<bound method MeanModel\.predict of <__main__\.MeanModel object at 0x[0-9a-f]+>>\n$/
		);
		expect(out(`${MODEL}\n\nm = MeanModel().fit([2])\nprint(m.predict(1))`)).toBe('[2.0]\n');
	});
});
