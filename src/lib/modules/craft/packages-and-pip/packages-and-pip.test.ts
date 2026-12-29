import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';
import files from './files.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis tasks.
const run = (code: string) => runProgram(code, { files: files.shop });
const lastLine = (code: string) => run(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('craft/packages-and-pip (Python in .venv)', () => {
	it('dotted panel: __init__.py runs first, at the import', () => {
		expect(run(examples.dotted).stdout).toBe('shop is loading\nstart\n10.0\n');
	});

	it('from-import panel: the init line once, then 20.0 and False', () => {
		expect(run(examples.fromImport).stdout).toBe('shop is loading\n20.0\nFalse\n');
	});

	it('a second import does not run __init__.py again', () => {
		const code = 'import shop.prices\nimport shop.stock\nfrom shop import stock\n';
		expect(run(code).stdout).toBe('shop is loading\n');
	});

	it('Predict output', () => {
		expect(run(examples.predict).stdout).toBe('shop is loading\nready\nTrue 5.0\n');
	});

	it('TryThis: import shop alone does not load prices', () => {
		expect(lastLine(examples.notLoaded)).toBe(
			"AttributeError: module 'shop' has no attribute 'prices'"
		);
	});

	it('TryThis: import shop.prices makes only shop known', () => {
		const code = examples.dotted.replace('shop.prices.net_price(11.9)', 'prices.net_price(11.9)');
		expect(lastLine(code)).toBe("NameError: name 'prices' is not defined");
	});

	it('mistake: pip install typed into Python is a SyntaxError', () => {
		expect(runProgram('pip install requests').error!.traceback).toContain('SyntaxError');
	});

	it('mistakes: the figures in the text', () => {
		expect(
			run('from shop.prices import net_price\nprint(net_price(11.9), net_price(23.8))').stdout
		).toBe('shop is loading\n10.0 20.0\n');
		expect(run('from shop import prices\nprint(prices.net_price(5.95))').stdout).toBe(
			'shop is loading\n5.0\n'
		);
	});
});
