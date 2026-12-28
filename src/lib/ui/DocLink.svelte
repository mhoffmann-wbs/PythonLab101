<!--
	Inline link to the official Python docs: <DocLink doc="print" /> → `print()` (as code),
	<DocLink doc="tutorial:errors" /> → the page's title. Use it in content wherever the text names
	something the docs explain. Names and URLs: docs/python.ts.
-->
<script lang="ts">
	import { docHref, docLabel, isApi, type PythonDoc } from '#lib/docs/python.ts';

	let { doc, label }: { doc: PythonDoc; label?: string } = $props();

	const api = $derived(isApi(doc));
	const text = $derived(label ?? docLabel(doc));
</script>

<a class="doc" class:api href={docHref(doc)} target="_blank" rel="noopener external">
	{#if api}<code>{text}</code>{:else}{text}{/if}
</a>

<style>
	/* The link blue fails AA on the tinted code chip; the text-safe series ink passes in both themes. */
	.doc.api code {
		color: var(--series-1-ink);
	}
</style>
