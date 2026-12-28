// Missions: a small program to write, checked by running it (missions/check.ts, ported from
// PCEP_prep's exercise grader). UI-free; `missions.test.ts` plays every solution in .venv.
import type { Localized } from '#lib/i18n/langs.ts';
import type { FunctionCheck } from '#lib/python/protocol.ts';

export type { FunctionCheck } from '#lib/python/protocol.ts';

/** One run of an `io` mission: lines typed into input(), and what the program must print. */
export interface IoCase {
	/** Lines fed to input(), one per line (input() shows no prompt while checking). */
	stdin?: string;
	/** What the program must print (compared line by line, ignoring trailing spaces). */
	stdout: string;
	/** Files the program must have written, with their exact text. */
	writes?: Record<string, string>;
}

interface MissionBase {
	/** Unique and stable (progress is stored under it): '<chapter>-<slug>'. */
	id: string;
	chapter: string;
	title: Localized;
	/**
	 * The task. Paragraphs separated by a blank line; `code` and **bold** are allowed, and a
	 * paragraph fenced with ``` is shown as a block of code or output (see ui/RichText).
	 */
	task: Localized;
	/** The code in the editor when the mission opens. It must not pass yet. */
	starter: string;
	/** A model solution (PEP 8); shown on request and played by the tests. */
	solution: string;
	/** Shown one at a time, from a nudge to nearly the answer (1–3). */
	hints: Localized[];
	/** Shown once every check passes. */
	success: Localized;
	/** Files in the working directory for every run (name → text). */
	files?: Record<string, string>;
}

/** You write a program; each case feeds input() and compares what it prints. */
export interface IoMission extends MissionBase {
	kind: 'io';
	cases: IoCase[];
}

/** You write a function; each check calls it. */
export interface FunctionMission extends MissionBase {
	kind: 'function';
	checks: FunctionCheck[];
}

export type Mission = IoMission | FunctionMission;
