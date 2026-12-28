<!--
	Free practice: a Python panel that runs like a notebook cell in its own namespace (variables carry
	over between runs; "Clear variables" empties it). Phase 2 (PLAN.md) adds the step-through, input(),
	files and a history.
-->
<script lang="ts">
	import PageMeta from '#lib/ui/PageMeta.svelte';
	import PythonPanel from '#lib/python/PythonPanel.svelte';
	import Button from '#lib/ui/Button.svelte';
	import { t } from '#lib/i18n/index.ts';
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

	function clearVariables() {
		panel?.resetScope();
		cleared = true;
	}
</script>

<PageMeta
	title={`${t(lang, 'sandbox.title')} – PythonLab101`}
	description={t(lang, 'sandbox.intro')}
	{lang}
/>

<div class="wrap">
	<h1>{t(lang, 'sandbox.title')}</h1>
	<p class="lead">{t(lang, 'sandbox.intro')}</p>
	<PythonPanel
		bind:this={panel}
		code={START}
		scope="sandbox"
		label={t(lang, 'sandbox.editor')}
		onran={() => (cleared = false)}
	>
		{#snippet status()}
			<div class="tools">
				<Button onclick={clearVariables}>{t(lang, 'sandbox.clearVariables')}</Button>
				{#if cleared}<span role="status">{t(lang, 'sandbox.variablesCleared')}</span>{/if}
			</div>
		{/snippet}
	</PythonPanel>
</div>

<style>
	.wrap {
		max-width: 56rem;
	}
	.lead {
		color: var(--ink-2);
	}
	.tools {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
		margin-top: 0.5rem;
	}
	.tools span {
		color: var(--muted);
		font-size: 0.9rem;
	}
</style>
