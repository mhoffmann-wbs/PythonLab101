// The requirements.txt the panel reads (name → text).
export default {
	project: { 'requirements.txt': 'requests==2.32.3\nrich==13.9.4\nnumpy==2.1.0\n' }
} satisfies Record<string, Record<string, string>>;
