import { describe, expect, it } from 'vitest';
import { capture, MAX_OUTPUT, OUTPUT_CUT } from './runtime.ts';

describe('capture', () => {
	it('keeps output up to MAX_OUTPUT, then says it was cut and drops the rest', () => {
		const seen: string[] = [];
		const out = capture((text) => seen.push(text));
		const line = new TextEncoder().encode('x'.repeat(999) + '\n');
		for (let i = 0; i < 300; i++) expect(out.write(line)).toBe(line.length);
		expect(out.text()).toBe(
			'x'.repeat(999).concat('\n').repeat(100).slice(0, MAX_OUTPUT) + OUTPUT_CUT
		);
		expect(seen.length).toBe(100);
	});
});
