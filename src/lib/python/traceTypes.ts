// The JSON a memory step-through is made of: written by python/trace.py, in CPython for the
// prerendered traces (scripts/gen_traces.mjs) and in Pyodide for edited code. Both run Python 3.14,
// so they produce the same JSON.
//
// Every step is a full snapshot: the call frames (names → values) and the heap objects they reach.
// Heap objects keep their id for the whole trace, so the view can key and animate them.
import type { PyError } from './protocol.ts';

/** What a name or an item points to. */
export type Value =
	/** A heap object, by id (see `HeapObject`). */
	| { ref: number }
	/**
	 * An immutable scalar drawn inline (int, float, str, bool, None, …): its repr, shortened. With
	 * `heap: 'all'` only None, True and False stay inline; everything else becomes a heap object.
	 */
	| { repr: string; type: string };

/** A name and its value: a variable, an attribute, a closure variable or a default argument. */
export interface Binding {
	name: string;
	value: Value;
}

export type HeapObject = { id: number; type: string } & (
	| {
			kind: 'list' | 'tuple' | 'set' | 'frozenset';
			items: Value[];
			/** Items left out after the first 30. */
			more: number;
	  }
	| {
			kind: 'dict';
			entries: [key: Value, value: Value][];
			more: number;
	  }
	| {
			/** A function defined in the code (or a lambda); `builtin` for print, len, math.sqrt, … */
			kind: 'function';
			name: string;
			/** The parameter list, defaults as "…" (e.g. "(items, factor=…)"); null for built-in functions. */
			params: string | null;
			builtin: boolean;
			/** Default values of parameters (the mutable-default trap lives here). */
			defaults: Binding[];
			/** Free variables of a closure, each pointing to a cell object. */
			closure: Binding[];
	  }
	| {
			/** A closure cell: the box a nested function reads an outer variable through. */
			kind: 'cell';
			/** null while the cell is still empty. */
			value: Value | null;
	  }
	| {
			/** A method bound to an object (`dog.bark` without calling it). */
			kind: 'method';
			name: string;
			self: Value;
			function: Value;
	  }
	| {
			/** A class defined in the code: methods and class variables (others: attrs empty). */
			kind: 'class';
			name: string;
			bases: string[];
			attrs: Binding[];
	  }
	| {
			/** An instance of a class defined in the code: its attributes. */
			kind: 'instance';
			cls: Value;
			attrs: Binding[];
	  }
	| {
			kind: 'generator';
			name: string;
			state: 'created' | 'suspended' | 'running' | 'closed';
			/** Line where a suspended generator will continue. */
			line: number | null;
			/** Local variables of a suspended generator. */
			locals: Binding[];
	  }
	| { kind: 'module'; name: string }
	| {
			/** A scalar as a heap object (only with `heap: 'all'`), or any other object (its repr). */
			kind: 'value' | 'object';
			repr: string;
	  }
);

export interface TraceFrame {
	/** Stable for the life of the call; recursive calls get different ids. */
	id: number;
	/** "Global", or the function's name ("<lambda>", "<genexpr>" for those). */
	name: string;
	/** The line this frame is at (for an outer frame: the line with the call). */
	line: number;
	vars: Binding[];
	/** The frame of a generator (a generator function or a generator expression); absent otherwise. */
	generator?: true;
}

export interface TraceStep {
	/**
	 * line: the line is about to run · return: a function returns `retval` · yield: a generator
	 * hands out `retval` · exception: `detail` was raised on the line (it may still be caught) ·
	 * end / error: the program finished, or stopped with `detail`.
	 */
	event: 'line' | 'return' | 'yield' | 'exception' | 'end' | 'error';
	line: number | null;
	/** Outermost first: Global, then each active call. */
	frames: TraceFrame[];
	/** The objects reachable from the frames (and from `retval`), by id. */
	heap: HeapObject[];
	/** Text printed since the previous step (input() lines included). */
	out: string;
	/** "ZeroDivisionError: division by zero" for exception and error steps. */
	detail: string | null;
	/** The value of a return or yield step. */
	retval: Value | null;
}

export interface Trace {
	steps: TraceStep[];
	/** The program reached the step limit and was stopped there. */
	truncated: boolean;
	error: PyError | null;
}

/** A step-through snippet in a module's traces.ts. */
export interface TraceSpec {
	code: string;
	/** Draw scalars as heap objects too, to show that rebinding creates a new object. */
	heap?: 'all';
	/** Lines for input(). */
	stdin?: string;
	/** Files in the working directory (name → text), as a panel's `files`. */
	files?: Record<string, string>;
	/** Step budget (default and maximum 200; examples aim for 10–25 steps). */
	maxSteps?: number;
}

export const MAX_TRACE_STEPS = 200;

/** A module's traces.generated.json (scripts/gen_traces.mjs). */
export interface TraceFile {
	/** Hash of harness.py + trace.py when the traces were recorded. */
	tracer: string;
	/** Per snippet name: the hash of its spec and the recorded trace. */
	traces: Record<string, Trace & { spec: string }>;
}
