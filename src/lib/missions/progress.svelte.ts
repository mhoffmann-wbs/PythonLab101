// Mission progress (the missions you have solved, and your latest code for each), persisted in
// localStorage. Call `progress.load()` once on the client before reading it (pages do it in
// onMount; prerendering sees no progress).
const KEY = 'pythonlab-missions';

interface Stored {
	solved: string[];
	code: Record<string, string>;
}

let state = $state<Stored>({ solved: [], code: {} });

function save() {
	try {
		localStorage.setItem(KEY, JSON.stringify(state));
	} catch {
		// Storage can be unavailable (private mode); progress still holds for this page view.
	}
}

export const progress = {
	load() {
		try {
			const stored = JSON.parse(localStorage.getItem(KEY) ?? '{}');
			if (stored && typeof stored === 'object')
				state = {
					solved: Array.isArray(stored.solved) ? stored.solved : [],
					code: stored.code && typeof stored.code === 'object' ? stored.code : {}
				};
		} catch {
			// Unreadable entry: start fresh.
		}
	},
	isSolved(mission: string): boolean {
		return state.solved.includes(mission);
	},
	solve(mission: string) {
		if (state.solved.includes(mission)) return;
		state = { ...state, solved: [...state.solved, mission] };
		save();
	},
	/** Your latest code for the mission (undefined: you haven't changed the starter). */
	code(mission: string): string | undefined {
		return state.code[mission];
	},
	saveCode(mission: string, code: string) {
		state = { ...state, code: { ...state.code, [mission]: code } };
		save();
	},
	restart(mission: string) {
		state = {
			solved: state.solved.filter((id) => id !== mission),
			code: Object.fromEntries(Object.entries(state.code).filter(([id]) => id !== mission))
		};
		save();
	}
};
