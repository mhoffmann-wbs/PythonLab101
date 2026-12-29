import { describe, expect, it } from 'vitest';
import { hasVenvPython, runProgram } from '#lib/python/testing.ts';
import examples from './examples.ts';
import files from './files.ts';

// Pins the claims content.{en,de}.md makes about the panel and the Predict. The shell commands are
// not run, and whether the code runs in a venv differs between the browser and the tests, so no claim
// is made about sys.prefix.
describe.skipIf(!hasVenvPython())('on-your-computer/venv-and-pip (Python in .venv)', () => {
	it('panel: the package names without versions', () => {
		const r = runProgram(examples.names, { files: files.project });
		expect(r).toMatchObject({ stdout: 'requests\nrich\nnumpy\n', error: null });
	});

	it('Predict: split on == gives name and version', () => {
		expect(runProgram(examples.predict).stdout).toBe('rich 13.9.4\n');
	});

	it('the pinned line of the text splits the same way', () => {
		expect(runProgram('print("requests==2.32.3".split("=="))').stdout).toBe(
			"['requests', '2.32.3']\n"
		);
	});

	it('TryThis: [1] prints versions; a line without == is an IndexError', () => {
		const code = examples.names.replace('[0]', '[1]');
		expect(runProgram(code, { files: files.project }).stdout).toBe('2.32.3\n13.9.4\n2.1.0\n');
		const bare = { 'requirements.txt': files.project['requirements.txt'] + 'pandas\n' };
		const r = runProgram(examples.names.replace('[0]', '[1]'), { files: bare });
		expect(r.error!.traceback.trimEnd().split('\n').at(-1)).toBe(
			'IndexError: list index out of range'
		);
	});
});
