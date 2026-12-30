<!--
	Guess the output, then reveal it. The question is the children; `code` (optional) is the snippet
	to read; `output` is what Python prints, pinned against CPython in the module test. Typing a guess
	is optional: if there is one, the reveal says whether it matches (trailing spaces and blank lines
	at the end don't count).

	<Predict code={examples.swap} output={'2 1\n'}>What does this print?</Predict>

	`files` (optional, from the module's files.ts) shows the files the snippet reads:
	<Predict code={examples.count} files={files.notes} output={'3\n'}>…</Predict>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import { currentLang, t } from '#lib/i18n/index.ts';
	import FileView from '#lib/python/FileView.svelte';

	interface Props {
		output: string;
		code?: string;
		files?: Record<string, string>;
		children: Snippet;
	}
	let { output, code, files, children }: Props = $props();
	const lang = $derived(currentLang());
	const id = $props.id();

	let guess = $state('');
	let revealed = $state(false);
	const tidy = (text: string) =>
		text
			.replace(/\r\n/g, '\n')
			.split('\n')
			.map((line) => line.trimEnd())
			.join('\n')
			.replace(/\n+$/, '');
	const verdict = $derived(guess.trim() ? tidy(guess) === tidy(output) : null);
</script>

<section class="predict" aria-labelledby="{id}-title {id}-question">
	<h2 id="{id}-title">{t(lang, 'predict.title')}</h2>
	<div class="question" id="{id}-question">{@render children()}</div>
	{#if files && Object.keys(files).length}
		<FileView heading={t(lang, 'python.files')} files={Object.entries(files)} />
	{/if}
	{#if code}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<pre tabindex="0"><code>{code.replace(/\n$/, '')}</code></pre>
	{/if}
	<label class="guess">
		<span>{t(lang, 'predict.guess')}</span>
		<textarea
			bind:value={guess}
			rows={Math.max(2, output.split('\n').length - 1)}
			spellcheck="false"
			autocomplete="off"></textarea>
	</label>
	<div class="actions">
		<button type="button" onclick={() => (revealed = !revealed)} aria-expanded={revealed}>
			{revealed ? t(lang, 'predict.hide') : t(lang, 'predict.reveal')}
		</button>
	</div>
	{#if revealed}
		<div class="answer" role="status">
			{#if verdict === true}
				<p class="right">✓ {t(lang, 'predict.right')}</p>
			{:else if verdict === false}
				<p class="wrong">{t(lang, 'predict.compare')}</p>
			{/if}
			<h3>{t(lang, 'predict.output')}</h3>
			{#if output.trim()}
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre tabindex="0"><code>{output.replace(/\n$/, '')}</code></pre>
			{:else}
				<p>{t(lang, 'predict.nothing')}</p>
			{/if}
		</div>
	{/if}
</section>

<style>
	.predict {
		border-left: 4px solid var(--series-7);
		background: color-mix(in srgb, var(--series-7) 7%, var(--surface));
		border-radius: 0 var(--radius) var(--radius) 0;
		padding: 0.75rem 1.25rem;
		margin: 1.5rem 0;
	}
	h2 {
		font-size: 1rem !important;
		margin: 0.25rem 0 !important;
		color: var(--ink);
	}
	h3 {
		font-size: 0.8rem;
		margin: 0.4rem 0 0.25rem;
		color: var(--ink-2);
	}
	.question :global(p) {
		margin: 0.25rem 0;
	}
	pre {
		margin: 0.4rem 0;
		padding: 0.5rem 0.75rem;
		background: var(--surface-2);
		border-radius: 6px;
		font: 0.85rem var(--mono);
		overflow-x: auto;
	}
	.guess {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		font-size: 0.85rem;
		color: var(--ink-2);
		margin-top: 0.4rem;
	}
	.guess textarea {
		font: 0.85rem var(--mono);
		color: var(--ink);
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 6px;
		padding: 0.3rem 0.5rem;
		max-width: 36rem;
	}
	.actions {
		margin-top: 0.5rem;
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
	button:hover {
		border-color: var(--accent);
	}
	.answer p {
		margin: 0.4rem 0 0;
	}
	.right {
		color: var(--series-6);
		font-weight: 600;
	}
	.wrong {
		color: var(--ink-2);
	}
</style>
