<script lang="ts">
	import { onMount, untrack, type Snippet } from 'svelte';
	import hljs from 'highlight.js/lib/core';
	import python from 'highlight.js/lib/languages/python';
	import { currentLang, t } from '#lib/i18n/index.ts';
	import type { PythonEditor } from '#lib/editor/codemirror.ts';
	import { pythonRunner, type RunOutcome } from './client.ts';
	import { TIMEOUT_TYPE, explainError } from './explain.ts';
	import FileView from './FileView.svelte';

	hljs.registerLanguage('python', python);

	/**
	 * Real Python in the browser (Pyodide). The code runs as a script (main.py) with fresh globals,
	 * in a working directory that holds only `files`, so `open('notes.txt')` works as it does
	 * locally. Output streams in; input() asks in a line below the output (or, on a page that isn't
	 * cross-origin isolated, reads from an input box); errors come with an explanation (explain.ts).
	 * The code is editable (CodeMirror, loaded on mount; the highlighted `<pre>` is the prerendered
	 * fallback until then). `code`: the example; "Reset code" brings it back. `open`: start expanded.
	 *
	 * With `scope` (sandbox) the code runs as a notebook cell in its own namespace: variables carry
	 * over and the last expression's value is printed. `status` renders below the output;
	 * `resetScope()` empties the namespace before the next run.
	 */
	interface Props {
		code: string;
		open?: boolean;
		scope?: string;
		/** Accessible name and visible label of the panel (default: "Python code"). */
		label?: string;
		/** Files in the working directory for each run (name → text). */
		files?: Record<string, string>;
		onran?: (event: { code: string; result: RunOutcome }) => void;
		/** Called with the editor's text after every edit (e.g. to save a mission attempt). */
		oncodechange?: (code: string) => void;
		status?: Snippet;
	}
	let {
		code: example,
		open = true,
		scope,
		label,
		files,
		onran,
		oncodechange,
		status
	}: Props = $props();
	let freshScope = true;
	const lang = $derived(currentLang());
	const html = $derived(hljs.highlight(example, { language: 'python' }).value);
	let copied = $state(false);

	let host: HTMLDivElement;
	let editor = $state<PythonEditor | null>(null);
	let code = $state(untrack(() => example));
	const edited = $derived(code !== example);

	/** input() can ask while the program runs; known only in the browser (after mount). */
	let interactive = $state(true);
	/** Lines for input() when it can't ask (no cross-origin isolation). */
	let stdin = $state('');
	const usesInput = $derived(/\binput\s*\(/.test(code));

	onMount(() => {
		interactive = pythonRunner.interactive;
		let destroyed = false;
		import('#lib/editor/codemirror.ts').then(({ createPythonEditor }) => {
			if (destroyed) return;
			editor = createPythonEditor({
				parent: host,
				text: code,
				label: t(lang, 'python.editorLabel'),
				onRun: execute,
				onChange: (text) => {
					code = text;
					oncodechange?.(text);
				}
			});
		});
		return () => {
			destroyed = true;
			editor?.destroy();
			// A program left waiting for input would block every later run: end its input.
			if (run.kind === 'busy' && run.phase === 'waiting') pythonRunner.provideInput(null);
		};
	});

	function reset() {
		setCode(example);
		oncodechange?.(example);
	}

	/** Puts `text` in the editor (e.g. a mission's solution); `focus` moves the focus there. */
	export function setCode(text: string, focus = true) {
		code = text;
		editor?.setText(text);
		if (focus) editor?.view.focus();
	}

	/** The editor's current text. */
	export function getCode() {
		return code;
	}

	/** The next run starts in an empty namespace (only with `scope`). */
	export function resetScope() {
		freshScope = true;
	}

	type Phase = 'loading' | 'packages' | 'running' | 'waiting';
	type RunState =
		| { kind: 'idle' }
		| { kind: 'busy'; phase: Phase }
		| { kind: 'done'; outcome: RunOutcome }
		| { kind: 'failed'; message: string };
	let run = $state<RunState>({ kind: 'idle' });
	/** stdout and stderr as they stream in (with the lines read by input()). */
	let output = $state('');
	const busy = $derived(run.kind === 'busy');
	const error = $derived(run.kind === 'done' ? run.outcome.error : null);
	const explanation = $derived(error ? explainError(error, lang) : null);
	/** Files the run made or changed (a stopped run reports none). */
	const written = $derived(
		run.kind === 'done' && !scope
			? Object.entries(run.outcome.files).filter(([name, text]) => files?.[name] !== text)
			: []
	);

	// Seconds since the run started, so a long first download doesn't look frozen.
	let elapsed = $state(0);
	$effect(() => {
		if (!busy) return;
		elapsed = 0;
		const timer = setInterval(() => elapsed++, 1000);
		return () => clearInterval(timer);
	});

	let answer = $state('');
	let answerField = $state<HTMLInputElement>();
	$effect(() => {
		if (run.kind === 'busy' && run.phase === 'waiting') answerField?.focus();
	});

	function sendInput(line: string | null) {
		if (run.kind !== 'busy' || run.phase !== 'waiting') return;
		run = { kind: 'busy', phase: 'running' };
		answer = '';
		pythonRunner.provideInput(line);
	}

	async function execute() {
		if (busy) return;
		// Another panel's program waiting for input would hold up this run: end its input.
		if (pythonRunner.waitingForInput) pythonRunner.provideInput(null);
		run = { kind: 'busy', phase: pythonRunner.status === 'idle' ? 'loading' : 'running' };
		output = '';
		const ran = code;
		const append = (text: string) => (output += text);
		try {
			const outcome = await pythonRunner.run(
				{
					code: ran,
					files,
					stdin: interactive ? undefined : stdin,
					interactive,
					...(scope === undefined ? {} : { scope, fresh: freshScope, display: true })
				},
				{
					onPackages: () => (run = { kind: 'busy', phase: 'packages' }),
					onStart: () => (run = { kind: 'busy', phase: 'running' }),
					onStdout: append,
					onStderr: append,
					onInputRequest: () => (run = { kind: 'busy', phase: 'waiting' })
				}
			);
			freshScope = false;
			run = { kind: 'done', outcome };
			onran?.({ code: ran, result: outcome });
		} catch (error) {
			run = { kind: 'failed', message: error instanceof Error ? error.message : String(error) };
		}
	}

	async function copy() {
		await navigator.clipboard.writeText(code);
		copied = true;
		setTimeout(() => (copied = false), 1500);
	}
</script>

<details class="python" {open}>
	<summary>
		<span class="badge">py</span>
		{label ?? t(lang, 'python.show')}
	</summary>
	<div class="body">
		<div class="bar">
			<small>{t(lang, 'python.note')}</small>
			<div class="actions">
				<button type="button" onclick={reset} disabled={!edited}>
					{t(lang, 'python.reset')}
				</button>
				<button type="button" onclick={copy}>
					{copied ? t(lang, 'python.copied') : t(lang, 'python.copy')}
				</button>
				<button type="button" class="run" onclick={execute} disabled={busy}>
					▶ {run.kind === 'idle' ? t(lang, 'python.run') : t(lang, 'python.runAgain')}
					<small>{t(lang, 'python.shortcut')}</small>
				</button>
			</div>
		</div>
		{#if files && Object.keys(files).length && !scope}
			<div class="seeded">
				<FileView heading={t(lang, 'python.files')} files={Object.entries(files)} />
			</div>
		{/if}
		<div class="editor">
			{#if !editor}
				<!-- Scrollable code must be keyboard-reachable (WCAG 2.1.1), hence the tabindex. -->
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<!-- The highlighted HTML comes from highlight.js over the module's own example. -->
				<!-- eslint-disable svelte/no-at-html-tags -->
				<pre tabindex="0"><code class="hljs">{@html html}</code></pre>
				<!-- eslint-enable svelte/no-at-html-tags -->
			{/if}
			<div bind:this={host}></div>
		</div>
		{#if !interactive && usesInput}
			<label class="stdin">
				<span>{t(lang, 'python.stdin')}</span>
				<textarea bind:value={stdin} rows="3" spellcheck="false"></textarea>
			</label>
		{/if}
		{#if run.kind !== 'idle'}
			<div class="output">
				<h4>{t(lang, 'python.output')}</h4>
				{#if output}
					<!-- Scrollable code must be keyboard-reachable (WCAG 2.1.1), hence the tabindex. -->
					<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
					<pre class="stdout" tabindex="0">{output}</pre>
				{/if}
				{#if run.kind === 'busy' && run.phase === 'waiting'}
					<form
						class="ask"
						onsubmit={(event) => {
							event.preventDefault();
							sendInput(answer);
						}}
					>
						<label>
							<span>{t(lang, 'python.waiting')}</span>
							<input bind:this={answerField} bind:value={answer} autocomplete="off" />
						</label>
						<button type="submit" class="run">{t(lang, 'python.send')}</button>
						<button type="button" onclick={() => sendInput(null)}>
							{t(lang, 'python.endInput')}
						</button>
					</form>
				{/if}
				<div aria-live="polite">
					{#if run.kind === 'busy' && run.phase !== 'waiting'}
						<p class="status">
							<span class="spinner" aria-hidden="true"></span>{t(lang, `python.${run.phase}`)}
							{#if elapsed > 2}<span class="elapsed">{elapsed} s</span>{/if}
						</p>
					{:else if run.kind === 'failed'}
						<p class="error">⚠ {t(lang, 'python.loadFailed')}</p>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre class="stdout error-text" tabindex="0">{run.message}</pre>
					{:else if run.kind === 'done'}
						{#if error}
							<p class="error">⚠ {t(lang, 'python.error')}</p>
							{#if error.type === TIMEOUT_TYPE}
								<p class="error-text">
									{t(lang, 'python.timeout', { s: pythonRunner.timeoutMs / 1000 })}
								</p>
							{:else}
								<!-- Scrollable code must be keyboard-reachable (WCAG 2.1.1), hence the tabindex. -->
								<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
								<pre class="stdout error-text" tabindex="0">{error.traceback.trimEnd()}</pre>
							{/if}
							{#if explanation}
								<div class="explain">
									<strong>{explanation.title}</strong>
									<p>{explanation.text}</p>
								</div>
							{/if}
						{:else}
							{#if !output.trim() && !run.outcome.images.length}
								<p class="status">{t(lang, 'python.noOutput')}</p>
							{/if}
							{#each run.outcome.images as src, i (i)}
								<img
									src="data:image/png;base64,{src}"
									alt={t(lang, 'python.figure', { n: i + 1 })}
								/>
							{/each}
						{/if}
					{/if}
				</div>
			</div>
		{/if}
		{#if written.length}
			<div class="written">
				<FileView heading={t(lang, 'python.written')} files={written} />
			</div>
		{/if}
		{@render status?.()}
	</div>
</details>

<style>
	.python {
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--surface);
		margin: 1rem 0;
	}
	summary {
		cursor: pointer;
		padding: 0.6rem 1rem;
		font-weight: 600;
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}
	.badge {
		font-family: var(--mono);
		font-size: 0.75rem;
		background: var(--series-4);
		color: #0b0b0b;
		border-radius: 4px;
		padding: 0 0.35rem;
	}
	.body {
		border-top: 1px solid var(--border);
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem 1rem;
		padding: 0.4rem 1rem;
		color: var(--muted);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
	.actions button {
		white-space: nowrap;
	}
	.bar button.run {
		background: var(--accent-fill);
		border-color: var(--accent-fill);
		color: var(--accent-ink);
		font-weight: 600;
	}
	.bar button.run small {
		font-weight: 400;
		margin-left: 0.25rem;
	}
	.editor,
	.seeded,
	.written {
		border-top: 1px solid var(--border);
	}
	.seeded,
	.written {
		padding: 0.6rem 1rem 0.75rem;
	}
	.bar button:disabled {
		opacity: 0.6;
		cursor: default;
	}
	.output {
		border-top: 1px solid var(--border);
		padding: 0.75rem 1rem 1rem;
	}
	.output h4 {
		margin: 0 0 0.4rem;
		font-size: 0.85rem;
		color: var(--ink-2);
	}
	.stdout {
		margin: 0 0 0.75rem;
		padding: 0.6rem 0.8rem;
		background: var(--surface-2);
		border-radius: 6px;
		font-size: 0.82rem;
		/* DataFrame reprs are tables: scroll sideways rather than wrap. */
		white-space: pre;
	}
	.error,
	.error-text {
		color: var(--critical);
	}
	.explain {
		border-left: 3px solid var(--critical);
		background: var(--surface-2);
		border-radius: 0 6px 6px 0;
		padding: 0.5rem 0.8rem;
		font-size: 0.9rem;
	}
	.explain p {
		margin: 0.2rem 0 0;
	}
	.ask {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		gap: 0.4rem;
		margin: 0 0 0.75rem;
	}
	.ask label,
	.stdin {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		font-size: 0.85rem;
		color: var(--ink-2);
	}
	.ask label {
		flex: 1 1 14rem;
	}
	.stdin {
		border-top: 1px solid var(--border);
		padding: 0.5rem 1rem;
	}
	.ask input,
	.stdin textarea {
		font: inherit;
		font-family: var(--mono);
		color: var(--ink);
		background: var(--surface-2);
		border: 1px solid var(--border);
		border-radius: 6px;
		padding: 0.25rem 0.5rem;
	}
	.ask button {
		border: 1px solid var(--border);
		background: var(--surface-2);
		color: var(--ink);
		border-radius: 6px;
		padding: 0.25rem 0.7rem;
		cursor: pointer;
		font-size: 0.85rem;
	}
	.ask button.run {
		background: var(--accent-fill);
		border-color: var(--accent-fill);
		color: var(--accent-ink);
		font-weight: 600;
	}
	.error {
		font-weight: 600;
		margin: 0 0 0.4rem;
	}
	.status {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--ink-2);
		margin: 0;
	}
	.elapsed {
		font-variant-numeric: tabular-nums;
		color: var(--muted);
	}
	.spinner {
		width: 14px;
		height: 14px;
		border: 2px solid var(--border);
		border-top-color: var(--accent);
		border-radius: 50%;
		animation: spin 0.8s linear infinite;
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.spinner {
			animation: none;
		}
	}
	img {
		display: block;
		max-width: 100%;
		margin: 0.5rem 0;
		border-radius: 6px;
		background: #fff;
	}
	.bar button {
		border: 1px solid var(--border);
		background: var(--surface-2);
		color: var(--ink);
		border-radius: 6px;
		padding: 0.15rem 0.6rem;
		cursor: pointer;
		font-size: 0.85rem;
	}
	pre {
		margin: 0;
		padding: 0.75rem 1rem 1rem;
		overflow-x: auto;
		font-size: 0.85rem;
		line-height: 1.5;
	}
	/* Syntax colours from the chart palette so both themes stay readable. */
	pre :global(.hljs-keyword),
	pre :global(.hljs-built_in) {
		color: var(--code-keyword);
	}
	pre :global(.hljs-string) {
		color: var(--code-string);
	}
	pre :global(.hljs-number),
	pre :global(.hljs-literal) {
		color: var(--code-number);
	}
	pre :global(.hljs-comment) {
		color: var(--muted);
		font-style: italic;
	}
	pre :global(.hljs-title),
	pre :global(.hljs-params) {
		color: var(--code-title);
	}
</style>
