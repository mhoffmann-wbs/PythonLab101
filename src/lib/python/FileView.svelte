<script lang="ts">
	import { currentLang, t } from '#lib/i18n/index.ts';

	/**
	 * Files under a heading, each as its name and its text: the files a panel or step-through starts
	 * with, or the files a run wrote. A null text is a file that isn't text.
	 */
	interface Props {
		heading: string;
		files: [name: string, text: string | null][];
	}
	let { heading, files }: Props = $props();
	const lang = $derived(currentLang());
	const id = $props.id();
</script>

<div class="files" role="group" aria-labelledby="{id}-heading">
	<p class="heading" id="{id}-heading">{heading}</p>
	{#each files as [name, text] (name)}
		<div class="file">
			<code class="name">{name}</code>
			{#if text === null}
				<p class="note">{t(lang, 'python.binaryFile')}</p>
			{:else if text === ''}
				<p class="note">{t(lang, 'python.emptyFile')}</p>
			{:else}
				<!-- Scrollable text must be keyboard-reachable (WCAG 2.1.1), hence the tabindex. -->
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre tabindex="0">{text.replace(/\n$/, '')}</pre>
			{/if}
		</div>
	{/each}
</div>

<style>
	.heading {
		margin: 0 0 0.4rem;
		font-weight: 600;
		font-size: 0.85rem;
		color: var(--ink-2);
	}
	.file + .file {
		margin-top: 0.6rem;
	}
	.name {
		font-size: 0.8rem;
		color: var(--ink-2);
	}
	pre {
		margin: 0.2rem 0 0;
		padding: 0.5rem 0.8rem;
		background: var(--surface-2);
		border-radius: 6px;
		font-size: 0.82rem;
		white-space: pre;
		overflow-x: auto;
		max-height: 16rem;
	}
	.note {
		margin: 0.2rem 0 0;
		font-size: 0.85rem;
		color: var(--muted);
	}
</style>
