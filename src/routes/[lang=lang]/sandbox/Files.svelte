<!--
	The files in the sandbox's working directory: pick one to read or edit it, add a new one, delete
	one, or bring back the samples. The page owns the files (and stores them); runs see them and
	write back.
-->
<script lang="ts">
	import Button from '#lib/ui/Button.svelte';
	import RichText from '#lib/ui/RichText.svelte';
	import { t, type Lang, type MessageKey } from '#lib/i18n/index.ts';
	import { fileNameProblem, MAX_FILES, type Files, type NameProblem } from '#lib/sandbox/store.ts';

	let {
		lang,
		files,
		dropped,
		onchange,
		onreset
	}: {
		lang: Lang;
		files: Files;
		dropped: string[];
		onchange: (files: Files) => void;
		onreset: () => void;
	} = $props();

	let selected = $state<string | null>(null);
	let newName = $state('');
	let problem = $state<NameProblem | 'full' | null>(null);
	const names = $derived(Object.keys(files).sort());
	const current = $derived(selected !== null && selected in files ? selected : null);

	const problemKey: Record<NameProblem | 'full', MessageKey> = {
		empty: 'sandbox.nameEmpty',
		chars: 'sandbox.nameChars',
		main: 'sandbox.nameMain',
		exists: 'sandbox.nameExists',
		full: 'sandbox.filesFull'
	};

	function add(event: SubmitEvent) {
		event.preventDefault();
		const name = newName.trim();
		problem = names.length >= MAX_FILES ? 'full' : fileNameProblem(name, names);
		if (problem) return;
		onchange({ ...files, [name]: '' });
		selected = name;
		newName = '';
	}

	function remove(name: string) {
		onchange(Object.fromEntries(Object.entries(files).filter(([n]) => n !== name)));
		selected = null;
	}
</script>

<section aria-labelledby="files-h">
	<h2 id="files-h">{t(lang, 'sandbox.files')}</h2>
	<p class="intro"><RichText inline text={t(lang, 'sandbox.filesIntro')} /></p>
	{#if names.length}
		<ul class="names">
			{#each names as name (name)}
				<li>
					<Button
						aria-pressed={current === name}
						onclick={() => (selected = current === name ? null : name)}
					>
						<code>{name}</code>
					</Button>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="muted">{t(lang, 'sandbox.noFiles')}</p>
	{/if}

	{#if current !== null}
		<div class="file">
			<label>
				<span>{t(lang, 'sandbox.fileContent', { name: current })}</span>
				<textarea
					value={files[current]}
					oninput={(e) => onchange({ ...files, [current]: e.currentTarget.value })}
					rows={Math.min(14, Math.max(4, (files[current] ?? '').split('\n').length + 1))}
					spellcheck="false"></textarea>
			</label>
			<Button onclick={() => remove(current)}>
				{t(lang, 'sandbox.deleteFile', { name: current })}
			</Button>
		</div>
	{/if}

	<form class="new" onsubmit={add}>
		<label>
			<span>{t(lang, 'sandbox.newFile')}</span>
			<input
				bind:value={newName}
				placeholder="data.txt"
				autocomplete="off"
				spellcheck="false"
				aria-describedby={problem ? 'file-problem' : undefined}
			/>
		</label>
		<Button type="submit">{t(lang, 'sandbox.addFile')}</Button>
		<Button onclick={onreset}>{t(lang, 'sandbox.resetFiles')}</Button>
	</form>
	<div aria-live="polite">
		{#if problem}
			<p class="warn" id="file-problem">{t(lang, problemKey[problem])}</p>
		{/if}
		{#if dropped.length}
			<p class="warn">{t(lang, 'sandbox.dropped', { names: dropped.join(', ') })}</p>
		{/if}
	</div>
</section>

<style>
	h2 {
		font-size: 1.1rem;
		margin: 1.5rem 0 0.4rem;
	}
	.intro {
		color: var(--ink-2);
		margin: 0 0 0.6rem;
	}
	.names {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
	}
	.names :global(button[aria-pressed='true']) {
		border-color: var(--accent);
	}
	.file {
		display: grid;
		gap: 0.5rem;
		justify-items: start;
		margin-top: 0.75rem;
	}
	.file label,
	.new label {
		display: grid;
		gap: 0.25rem;
		font-size: 0.9rem;
		color: var(--ink-2);
	}
	.file label {
		justify-self: stretch;
	}
	textarea,
	input {
		font: 0.88rem var(--mono);
		padding: 0.4rem 0.6rem;
		border: 1px solid var(--border);
		border-radius: 6px;
		background: var(--surface);
		color: var(--ink);
	}
	.new {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		gap: 0.5rem;
		margin-top: 1rem;
	}
	.muted {
		color: var(--muted);
	}
	.warn {
		margin: 0.5rem 0 0;
		color: var(--ink-2);
		border-left: 3px solid var(--series-2);
		padding-left: 0.6rem;
	}
</style>
