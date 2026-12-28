// Files the panels, the step-through and the Predict start with. `pathlib.test.ts` runs the snippets with them.

export default {
	steps: {
		'logs/monday.txt': '4200\n',
		'logs/tuesday.txt': '6100\n',
		'logs/notes.md': 'Rain on Tuesday.\n'
	}
} satisfies Record<string, Record<string, string>>;
