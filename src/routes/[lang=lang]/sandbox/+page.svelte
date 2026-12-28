<!--
	Free practice: a Python panel that runs like a notebook cell in its own namespace (variables carry
	over between runs; "Clear variables" empties it; input() asks as usual), a step-through of the
	editor's code, the files of its working directory and a history of the code you ran. Files and
	history are kept in localStorage (lib/sandbox/store.ts).
-->
<script lang="ts">
	import { onMount } from 'svelte';
	import PageMeta from '#lib/ui/PageMeta.svelte';
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import Button from '#lib/ui/Button.svelte';
	import { t } from '#lib/i18n/index.ts';
	import type { RunOutcome } from '#lib/python/client.ts';
	import {
		addToHistory,
		filesAfterRun,
		FILES_KEY,
		HISTORY_KEY,
		parseFiles,
		parseHistory,
		SAMPLE_FILES,
		type Files,
		type HistoryEntry
	} from '#lib/sandbox/store.ts';
	import StepThrough from './StepThrough.svelte';
	import FileList from './Files.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const lang = $derived(data.lang);

	const START = `name = "Ada"
greeting = "Hello, " + name + "!"
print(greeting)
len(greeting)
`;

	let panel = $state<PythonPanel>();
	let cleared = $state(false);
	let history = $state<HistoryEntry[]>([]);
	// Prerendering sees the samples; the stored files replace them on mount.
	let files = $state<Files>({ ...SAMPLE_FILES });
	let dropped = $state<string[]>([]);
	/** A plain copy for the worker (a state proxy can't be posted). */
	const runFiles = $derived($state.snapshot(files));

	onMount(() => {
		history = parseHistory(localStorage.getItem(HISTORY_KEY));
		files = parseFiles(localStorage.getItem(FILES_KEY));
	});

	function store(key: string, value: unknown) {
		try {
			localStorage.setItem(key, JSON.stringify(value));
		} catch {
			// Storage unavailable or full: the state lasts for this page view.
		}
	}

	function setFiles(next: Files) {
		files = next;
		store(FILES_KEY, next);
	}

	function onran({ code, result }: { code: string; result: RunOutcome }) {
		cleared = false;
		history = addToHistory(history, code, result.error === null);
		store(HISTORY_KEY, history);
		// A stopped run reports no files: keep the ones from before.
		if (result.timedOut) return;
		const after = filesAfterRun(result.files);
		dropped = after.dropped;
		setFiles(after.files);
	}

	function clearVariables() {
		panel?.resetScope();
		cleared = true;
	}

	function clearHistory() {
		history = [];
		store(HISTORY_KEY, history);
	}
</script>

<PageMeta
	title={`${t(lang, 'sandbox.title')} – PythonLab101`}
	description={t(lang, 'sandbox.intro')}
	{lang}
/>

<div class="page">
	<h1>{t(lang, 'sandbox.title')}</h1>
	<p class="lead">{t(lang, 'sandbox.intro')}</p>
	<PythonPanel
		bind:this={panel}
		code={START}
		scope="sandbox"
		files={runFiles}
		label={t(lang, 'sandbox.editor')}
		{onran}
	>
		{#snippet status()}
			<div class="tools">
				<Button onclick={clearVariables}>{t(lang, 'sandbox.clearVariables')}</Button>
				<span aria-live="polite">
					{#if cleared}{t(lang, 'sandbox.variablesCleared')}{/if}
				</span>
			</div>
		{/snippet}
	</PythonPanel>

	<div class="below">
		<div>
			<StepThrough {lang} getCode={() => panel?.getCode() ?? START} files={() => runFiles} />
			<FileList
				{lang}
				{files}
				{dropped}
				onchange={setFiles}
				onreset={() => {
					dropped = [];
					setFiles({ ...SAMPLE_FILES });
				}}
			/>
		</div>

		<section class="history" aria-labelledby="history-h">
			<div class="history-head">
				<h2 id="history-h">{t(lang, 'sandbox.history')}</h2>
				{#if history.length}
					<Button onclick={clearHistory}>{t(lang, 'sandbox.clearHistory')}</Button>
				{/if}
			</div>
			{#if history.length}
				<ol>
					{#each history as e (e.code)}
						<li>
							<button
								type="button"
								class="entry"
								aria-label={t(lang, 'sandbox.useEntry', { code: e.code.split('\n')[0] })}
								onclick={() => panel?.setCode(e.code + '\n')}
							>
								<code>{e.code}</code>
								{#if !e.ok}<small class="failed">{t(lang, 'sandbox.failed')}</small>{/if}
							</button>
						</li>
					{/each}
				</ol>
			{:else}
				<p class="muted">{t(lang, 'sandbox.historyEmpty')}</p>
			{/if}
		</section>
	</div>
</div>

<style>
	.page {
		max-width: 1100px;
	}
	.lead {
		color: var(--ink-2);
		max-width: var(--content-width);
	}
	.tools {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
		border-top: 1px solid var(--border);
		padding: 0.6rem 1rem;
		color: var(--ink-2);
		font-size: 0.9rem;
	}
	.below {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
		gap: 1.5rem;
		align-items: start;
	}
	@media (max-width: 1000px) {
		.below {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	h2 {
		font-size: 1.1rem;
		margin: 1.5rem 0 0.6rem;
	}
	.muted {
		color: var(--muted);
	}
	.history-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.5rem;
	}
	.history ol {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.4rem;
		max-height: 32rem;
		overflow-y: auto;
	}
	.entry {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		width: 100%;
		text-align: left;
		padding: 0.45rem 0.6rem;
		border: 1px solid var(--border);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink);
		cursor: pointer;
	}
	.entry:hover {
		border-color: var(--accent);
	}
	.entry code {
		font: 0.82rem var(--mono);
		padding: 0;
		background: none;
		box-shadow: none;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
		display: -webkit-box;
		-webkit-line-clamp: 4;
		line-clamp: 4;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.failed {
		color: var(--critical);
	}
</style>
