import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';

// Pins the claims content.{en,de}.md makes about the Python panels, the Predict and the TryThis tasks.
const out = (code: string) => runProgram(code).stdout;
const lastLine = (code: string) => runProgram(code).error!.traceback.trimEnd().split('\n').at(-1);

describe.skipIf(!hasVenvPython())('ecosystem/requests (Python in .venv)', () => {
	it('the requests snippet is valid Python (it is shown, never run)', () => {
		const code = `import ast\nast.parse(${JSON.stringify(examples.get)})\n`;
		expect(runProgram(code).error).toBeNull();
	});

	it('parse panel: a dict, then values from the nested JSON', () => {
		expect(out(examples.parse)).toBe("<class 'dict'>\nBerlin 18.5\nrain\n12\n");
	});

	it('Predict output: true becomes True', () => {
		expect(out(examples.predict)).toBe('True\n5\n');
	});

	it('TryThis: the keys and a calculation with a value', () => {
		expect(out(examples.keys)).toBe("['city', 'temp']\n37.0\n");
	});

	it('mistakes: single quotes, a missing key, a list at the top', () => {
		expect(lastLine('import json\n\njson.loads("{\'a\': 1}")\n')).toBe(
			'json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)'
		);
		expect(lastLine("import json\n\njson.loads('{\"a\": 1}')['b']\n")).toBe("KeyError: 'b'");
		expect(out("import json\n\nprint(json.loads('[1, 2]'))\n")).toBe('[1, 2]\n');
	});
});
