// The sandbox's state kept in localStorage: the history of code you ran and the files in its
// working directory. Pure helpers (the page calls them in onMount and after each run), so the
// rules are unit-tested.

export interface HistoryEntry {
	code: string;
	/** The run ended without an error. */
	ok: boolean;
}

export type Files = Record<string, string>;

export const HISTORY_KEY = 'pythonlab-sandbox-history';
export const FILES_KEY = 'pythonlab-sandbox-files';
export const MAX_HISTORY = 50;
/** Text files larger than this aren't kept (localStorage holds about 5 MB per site). */
export const MAX_FILE_CHARS = 100_000;
export const MAX_FILES = 30;

/** The files the sandbox starts with (and "Reset files" brings back). */
export const SAMPLE_FILES: Files = {
	'notes.txt': 'buy milk\ncall Sam\nwater the plants\n',
	'prices.csv': 'item,price\nbread,2.5\nmilk,1.2\neggs,3.0\n'
};

/** The history with `code` added at the top (an earlier copy of the same code moves up). */
export function addToHistory(history: HistoryEntry[], code: string, ok: boolean): HistoryEntry[] {
	const text = code.trim();
	if (!text) return history;
	return [{ code: text, ok }, ...history.filter((e) => e.code !== text)].slice(0, MAX_HISTORY);
}

export function parseHistory(raw: string | null): HistoryEntry[] {
	try {
		const stored = JSON.parse(raw ?? '[]');
		return Array.isArray(stored)
			? stored
					.filter(
						(e): e is HistoryEntry => typeof e?.code === 'string' && typeof e.ok === 'boolean'
					)
					.slice(0, MAX_HISTORY)
			: [];
	} catch {
		return [];
	}
}

/** Stored files, or the samples when nothing (readable) is stored. */
export function parseFiles(raw: string | null): Files {
	if (raw === null) return { ...SAMPLE_FILES };
	try {
		const stored = JSON.parse(raw);
		if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return { ...SAMPLE_FILES };
		return Object.fromEntries(
			Object.entries(stored).filter(
				(e): e is [string, string] => fileNameProblem(e[0]) === null && typeof e[1] === 'string'
			)
		);
	} catch {
		return { ...SAMPLE_FILES };
	}
}

export type NameProblem = 'empty' | 'chars' | 'main' | 'exists';

/**
 * Why a file name can't be used, or null. Names are relative paths of letters, digits, `_`, `-`
 * and `.` (folders with `/`); `main.py` is where your code runs.
 */
export function fileNameProblem(name: string, existing: string[] = []): NameProblem | null {
	if (!name.trim()) return 'empty';
	if (!/^[\w.-]+(\/[\w.-]+)*$/.test(name) || name.split('/').some((p) => /^\.+$/.test(p)))
		return 'chars';
	if (name === 'main.py') return 'main';
	if (existing.includes(name)) return 'exists';
	return null;
}

/**
 * The files after a run: the working directory as the run left it. Binary files (null), files
 * over MAX_FILE_CHARS and anything past MAX_FILES are left out; `dropped` names them.
 */
export function filesAfterRun(after: Record<string, string | null>): {
	files: Files;
	dropped: string[];
} {
	const files: Files = {};
	const dropped: string[] = [];
	for (const [name, text] of Object.entries(after)) {
		if (
			text === null ||
			text.length > MAX_FILE_CHARS ||
			fileNameProblem(name) !== null ||
			Object.keys(files).length >= MAX_FILES
		)
			dropped.push(name);
		else files[name] = text;
	}
	return { files, dropped };
}
