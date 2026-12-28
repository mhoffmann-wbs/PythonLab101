<!--
	Plain text with `code` and **bold** spans (mission tasks, hints). Paragraphs are separated by a
	blank line; a paragraph fenced with ``` (no blank line inside) is a block of code or output.
	With `inline`, the text is rendered without paragraph tags.
-->
<script lang="ts">
	let { text, inline = false }: { text: string; inline?: boolean } = $props();

	type Part = { kind: 'code' | 'bold' | 'text'; text: string };

	function spansOf(p: string): Part[] {
		return p
			.trim()
			.split(/(`[^`]+`|\*\*[^*]+\*\*)/)
			.filter(Boolean)
			.map((part) =>
				part.startsWith('`')
					? { kind: 'code', text: part.slice(1, -1) }
					: part.startsWith('**')
						? { kind: 'bold', text: part.slice(2, -2) }
						: { kind: 'text', text: part }
			);
	}

	const blocks = $derived(
		(inline ? [text.replace(/\s*\n\s*/g, ' ')] : text.split(/\n\s*\n/)).map((p) =>
			!inline && p.trim().startsWith('```')
				? { pre: p.trim().split('\n').slice(1, -1).join('\n'), parts: [] }
				: { pre: null, parts: spansOf(p) }
		)
	);
</script>

{#snippet spans(parts: Part[])}
	{#each parts as part, i (i)}
		{#if part.kind === 'code'}<code>{part.text}</code>{:else if part.kind === 'bold'}<strong>
				{part.text}
			</strong>{:else}{part.text}{/if}
	{/each}
{/snippet}

{#if inline}
	{@render spans(blocks[0]!.parts)}
{:else}
	{#each blocks as block, i (i)}
		{#if block.pre !== null}
			<!-- Scrollable code must be keyboard-reachable (WCAG 2.1.1), hence the tabindex. -->
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre class="block" tabindex="0">{block.pre}</pre>
		{:else}
			<p>{@render spans(block.parts)}</p>
		{/if}
	{/each}
{/if}

<style>
	.block {
		margin: 0 0 1rem;
		padding: 0.6rem 0.9rem;
		overflow-x: auto;
		font: 0.9rem/1.5 var(--mono);
		background: var(--surface-2);
		border: 1px solid var(--border);
		border-radius: 6px;
	}
</style>
