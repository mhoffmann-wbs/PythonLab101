<!--
	A memory step-through: the code with the line that runs next (▶) and the one that just ran, step
	chips (a slider for long traces), back / play / next, one or two sentences per step (steps.ts), the
	memory (MemoryView) and the output so far. The trace comes prerendered (traces.generated.json,
	recorded in CPython by scripts/gen_traces.mjs); "Edit code" lets you change the code and records a
	new trace in the browser (Pyodide, same tracer). Controls modelled on PandasLab101's StepPlayer.

	In module content:
	  <StepPlayer spec={specs.alias} trace={traces.traces.alias} />
	with `import specs from './traces.ts'` and `import traces from './traces.generated.json'`.
-->
<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { currentLang, t } from '#lib/i18n/index.ts';
	import { pythonRunner } from '#lib/python/client.ts';
	import FileView from '#lib/python/FileView.svelte';
	import type { Trace, TraceSpec } from '#lib/python/traceTypes.ts';
	import MemoryView from './MemoryView.svelte';
	import {
		changedBindings,
		changedObjects,
		codeParts,
		describeStep,
		outputUpTo,
		previousLine
	} from './steps.ts';

	interface Props {
		spec: TraceSpec;
		trace: Trace;
		/** Offer "Edit code" (live retrace in the browser). */
		editable?: boolean;
	}
	let { spec, trace: recorded, editable = true }: Props = $props();
	const lang = $derived(currentLang());

	/** The live trace of edited code, or null for the recorded one. */
	let live = $state<{ code: string; trace: Trace } | null>(null);
	const trace = $derived(live?.trace ?? recorded);
	const code = $derived(live?.code ?? spec.code);
	const lines = $derived(code.replace(/\n$/, '').split('\n'));

	let index = $state(0);
	const step = $derived(trace.steps[Math.min(index, trace.steps.length - 1)]!);
	const last = $derived(trace.steps.length - 1);
	const nextLine = $derived(step.event === 'end' ? null : step.line);
	const ranLine = $derived(previousLine(trace, index));
	const sentences = $derived(describeStep(trace, index, lang).map(codeParts));
	const output = $derived(outputUpTo(trace, index));
	const chips = $derived(trace.steps.length <= 40);

	const mark = (e: (typeof trace.steps)[number]['event']) =>
		({ line: '', return: '↩', yield: '⤴', exception: '⚠', end: '■', error: '⚠' })[e];
	function chipLabel(i: number) {
		const s = trace.steps[i]!;
		if (s.event === 'end') return t(lang, 'step.chipEnd', { i: i + 1 });
		return t(lang, 'step.chipLine', { i: i + 1, n: s.line ?? '?' });
	}

	// --- controls ---
	let playing = $state(false);
	let timer: ReturnType<typeof setInterval> | undefined;
	function stop() {
		playing = false;
		clearInterval(timer);
	}
	function go(i: number) {
		stop();
		index = Math.max(0, Math.min(last, i));
	}
	function play() {
		if (playing) return stop();
		if (index >= last) index = 0;
		playing = true;
		timer = setInterval(() => {
			if (index >= last) stop();
			else index++;
		}, 1400);
	}
	onMount(() => stop);

	// --- editing: a new trace recorded in the browser ---
	let editing = $state(false);
	let draft = $state(untrack(() => spec.code));
	let stdin = $state(untrack(() => spec.stdin ?? ''));
	const usesInput = $derived(/\binput\s*\(/.test(draft));
	let busy = $state(false);
	let problem = $state<string | null>(null);

	function startEditing() {
		stop();
		draft = code;
		editing = true;
	}

	async function retrace() {
		stop();
		busy = true;
		problem = null;
		try {
			const outcome = await pythonRunner.run({
				code: draft,
				stdin: usesInput ? stdin : undefined,
				files: spec.files,
				trace: { heap: spec.heap, maxSteps: spec.maxSteps }
			});
			if (outcome.trace) {
				live = { code: draft, trace: outcome.trace };
				index = 0;
				editing = false;
			} else if (outcome.timedOut)
				problem = t(lang, 'python.timeout', { s: pythonRunner.timeoutMs / 1000 });
			else problem = outcome.error?.traceback ?? t(lang, 'python.error');
		} catch (error) {
			problem = error instanceof Error ? error.message : String(error);
		} finally {
			busy = false;
		}
	}

	function reset() {
		stop();
		live = null;
		draft = spec.code;
		stdin = spec.stdin ?? '';
		editing = false;
		problem = null;
		index = 0;
	}
</script>

<div class="player">
	{#if spec.files && Object.keys(spec.files).length}
		<FileView heading={t(lang, 'python.files')} files={Object.entries(spec.files)} />
	{/if}
	<div class="top">
		{#if editing}
			<div class="edit">
				<textarea
					class="code"
					bind:value={draft}
					aria-label={t(lang, 'step.editorLabel')}
					rows={Math.max(2, draft.split('\n').length)}
					spellcheck="false"
					autocomplete="off"></textarea>
				{#if usesInput}
					<label class="stdin">
						<span>{t(lang, 'python.stdin')}</span>
						<textarea bind:value={stdin} rows="2" spellcheck="false"></textarea>
					</label>
				{/if}
			</div>
		{:else}
			<!-- Scrollable code must be keyboard-reachable (WCAG 2.1.1), hence the tabindex. -->
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre class="code listing" tabindex="0"><code
					>{#each lines as text, i (i)}<span
							class="line"
							class:next={nextLine === i + 1}
							class:ran={ranLine === i + 1 && nextLine !== i + 1}
							><span class="gutter" aria-hidden="true"
								>{nextLine === i + 1 ? '▶' : ranLine === i + 1 ? '✓' : ''}</span
							><span class="no" aria-hidden="true">{i + 1}</span>{text || ' '}</span
						>{/each}</code
				></pre>
		{/if}
		{#if editable}
			<div class="actions">
				{#if editing}
					<button class="primary" onclick={retrace} disabled={busy}>
						{busy ? t(lang, 'step.retracing') : `▶ ${t(lang, 'step.retrace')}`}
					</button>
					<button onclick={() => (editing = false)} disabled={busy}>
						{t(lang, 'step.cancel')}
					</button>
				{:else}
					<button onclick={startEditing}>✎ {t(lang, 'step.edit')}</button>
				{/if}
				{#if live || editing}
					<button onclick={reset} disabled={busy}>{t(lang, 'step.reset')}</button>
				{/if}
			</div>
		{/if}
	</div>

	{#if problem}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<pre class="problem" role="status" tabindex="0">{problem}</pre>
	{/if}

	{#if chips}
		<ol class="chips" aria-label={t(lang, 'step.steps')}>
			{#each trace.steps as s, i (i)}
				<li>
					<button
						class:active={i === index}
						class:done={i < index}
						aria-current={i === index ? 'step' : undefined}
						aria-label={chipLabel(i)}
						onclick={() => go(i)}
					>
						{s.event === 'line' ? s.line : mark(s.event)}
					</button>
				</li>
			{/each}
		</ol>
	{:else}
		<input
			class="slider"
			type="range"
			min="0"
			max={last}
			value={index}
			aria-label={t(lang, 'step.steps')}
			oninput={(e) => go(Number(e.currentTarget.value))}
		/>
	{/if}

	<div class="controls">
		<button onclick={() => go(index - 1)} disabled={index === 0}>
			← <span class="visually-hidden">{t(lang, 'step.prev')}</span>
		</button>
		<button class="primary" onclick={play}>
			{playing ? `❚❚ ${t(lang, 'step.pause')}` : `▶ ${t(lang, 'step.play')}`}
		</button>
		<button onclick={() => go(index + 1)} disabled={index === last}>
			<span class="visually-hidden">{t(lang, 'step.next')}</span> →
		</button>
		<span class="count">{t(lang, 'step.count', { i: index + 1, n: trace.steps.length })}</span>
	</div>

	<div class="explain" aria-live="polite">
		{#each sentences as parts, i (i)}
			<p>
				{#each parts as part, j (j)}{#if part.code}<code>
							{part.text}
						</code>{:else}{part.text}{/if}{/each}
			</p>
		{/each}
		{#if trace.truncated && index === last}
			<p class="note">{t(lang, 'step.truncated', { n: trace.steps.length })}</p>
		{/if}
	</div>

	<MemoryView
		{step}
		changedNames={changedBindings(trace, index)}
		changedObjects={changedObjects(trace, index)}
		objects={trace.steps.some((s) => s.heap.length > 0)}
	/>

	<div class="out">
		<div class="label">{t(lang, 'step.output')}</div>
		{#if output}
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre tabindex="0">{output}</pre>
		{:else}
			<p class="muted">{t(lang, 'step.noOutput')}</p>
		{/if}
	</div>
</div>

<style>
	.player {
		margin: 1.5rem 0;
		padding: 0.85rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--surface);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.top {
		display: flex;
		gap: 0.5rem;
		align-items: flex-start;
		flex-wrap: wrap;
	}
	.code,
	.edit {
		flex: 1 1 20rem;
		min-width: 0;
		margin: 0;
	}
	.code {
		padding: 0.5rem 0;
		border: 1px solid var(--border);
		border-radius: 6px;
		font: 0.88rem/1.55 var(--mono);
		background: var(--surface-2);
		color: var(--ink);
		overflow-x: auto;
	}
	textarea.code {
		width: 100%;
		box-sizing: border-box;
		padding: 0.5rem 0.75rem;
		resize: vertical;
	}
	.edit {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.stdin {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		font-size: 0.85rem;
		color: var(--ink-2);
	}
	.stdin textarea {
		font: 0.85rem var(--mono);
		color: var(--ink);
		background: var(--surface-2);
		border: 1px solid var(--border);
		border-radius: 6px;
		padding: 0.25rem 0.5rem;
	}
	.line {
		display: block;
		padding-right: 0.75rem;
	}
	.line.next {
		background: color-mix(in srgb, var(--accent) 20%, transparent);
	}
	.line.ran {
		background: color-mix(in srgb, var(--series-3) 12%, transparent);
	}
	.gutter {
		display: inline-block;
		width: 1.4rem;
		text-align: center;
		color: var(--accent);
	}
	.line.ran .gutter {
		color: var(--muted);
	}
	.no {
		display: inline-block;
		width: 1.6rem;
		margin-right: 0.6rem;
		text-align: right;
		color: var(--muted);
		user-select: none;
	}
	.actions {
		display: flex;
		gap: 0.4rem;
		flex-wrap: wrap;
	}
	button {
		font: 600 0.85rem var(--font);
		padding: 0.35rem 0.75rem;
		border-radius: 6px;
		border: 1px solid var(--border);
		background: var(--surface);
		color: var(--ink);
		cursor: pointer;
	}
	button:hover:not(:disabled) {
		border-color: var(--accent);
	}
	button:disabled {
		opacity: 0.5;
		cursor: default;
	}
	button.primary {
		background: var(--accent-fill);
		border-color: var(--accent-fill);
		color: var(--accent-ink);
	}
	.problem {
		margin: 0;
		font: 0.82rem var(--mono);
		padding: 0.45rem 0.7rem;
		border-left: 3px solid var(--critical);
		background: color-mix(in srgb, var(--critical) 8%, transparent);
		white-space: pre-wrap;
	}
	.chips {
		list-style: none;
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
	}
	.chips button {
		font: 700 0.75rem var(--mono);
		min-width: 1.9rem;
		padding: 0.2rem 0.4rem;
	}
	.chips button.done {
		color: var(--ink-2);
	}
	.chips button.active {
		background: var(--accent-fill);
		border-color: var(--accent-fill);
		color: var(--accent-ink);
	}
	.slider {
		width: 100%;
		accent-color: var(--accent);
	}
	.controls {
		display: flex;
		gap: 0.4rem;
		align-items: center;
	}
	.count {
		margin-left: auto;
		font-size: 0.85rem;
		color: var(--muted);
		font-variant-numeric: tabular-nums;
	}
	.explain {
		min-height: 2.8rem;
	}
	.explain p {
		margin: 0 0 0.2rem;
	}
	.note,
	.muted {
		color: var(--muted);
		margin: 0;
	}
	.out .label {
		margin: 0 0 0.3rem;
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--muted);
	}
	.out pre {
		margin: 0;
		padding: 0.5rem 0.75rem;
		background: var(--surface-2);
		border-radius: 6px;
		font: 0.85rem var(--mono);
		overflow-x: auto;
	}
</style>
