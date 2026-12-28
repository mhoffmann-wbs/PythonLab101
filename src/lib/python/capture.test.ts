import { describe, expect, it } from 'vitest';
import { hasVenvPython, runCells } from './testing.ts';

describe.skipIf(!hasVenvPython())('cells (_lab_run)', () => {
	it('keeps variables per scope and prints the last expression', () => {
		const [a, b, c] = runCells([
			{ code: 'x = 2\nx * 21', scope: 's', fresh: true, display: true },
			{ code: 'x + 1', scope: 's', display: true },
			{ code: 'x', scope: 'other', fresh: true, display: true }
		]);
		expect(a).toMatchObject({ ok: true, stdout: '42\n', expr: 'x * 21' });
		expect(b).toMatchObject({ ok: true, stdout: '3\n' });
		expect(c).toMatchObject({ ok: false, errorType: 'NameError' });
	});

	it('shows only the cell’s own frames in a traceback', () => {
		const [r] = runCells([{ code: 'def f():\n    return 1 / 0\nf()', fresh: true }]);
		expect(r.ok).toBe(false);
		if (r.ok) return;
		expect(r.error).toContain('ZeroDivisionError: division by zero');
		expect(r.error).toContain('line 2, in f');
		expect(r.error).not.toMatch(/_lab_/);
	});
});
